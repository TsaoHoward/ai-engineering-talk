import{n as e}from"./rolldown-runtime-CGguqr29.js";import{bt as t,xt as n,yt as r}from"./ai-engineering-talk-BiSLlkYY.js";import{L as i,S as a,Y as o,_ as s,b as c,bt as l,g as u,h as d,ht as f,t as p,v as m,vt as h,w as g,y as _}from"./modules/vue-BQ9wn_fp.js";import{n as v,t as y}from"./slidev/default-BpaWdDwj.js";var b;function x(){return(x=e((()=>{b=`import { and, count, desc, eq, gte, lt, type SQL } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/sqlite-proxy'
import type { ApiResponse, Order, OrderPage, OrderQuery } from './domain'
import { InvalidQueryError, parseOrderQuery, toExclusiveUtcDate } from './domain'
import { ordersTable } from './schema'
import type { DbCommand } from './mock-db'

export type Variant = 'ai-direct' | 'project-convention'
export type ApiResult = { status: number; body: unknown }
export type DbTransport = (command: DbCommand) => Promise<unknown[][] | Record<string, unknown>[]>

// Deliberately short path: controller -> repository -> parameterized SQL.
export class OrderRepository {
  constructor(private readonly execute: DbTransport) {}

  async search(query: OrderQuery): Promise<OrderPage> {
    const conditions: string[] = []
    const params: (string | number)[] = []
    if (query.status !== undefined) {
      conditions.push('status = ?')
      params.push(query.status)
    }
    if (query.fromDate && query.toDate) {
      conditions.push('created_at >= ? and created_at < ?')
      params.push(query.fromDate + 'T00:00:00.000Z', toExclusiveUtcDate(query.toDate))
    }
    const where = conditions.length ? ' WHERE ' + conditions.join(' AND ') : ''
    const countRows = await this.execute({
      sql: 'SELECT COUNT(*) AS value FROM orders' + where,
      params, method: 'objects',
    }) as { value: number }[]
    const items = await this.execute({
      sql: 'SELECT id, customer_id AS customerId, status, created_at AS createdAt FROM orders'
        + where + ' ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?',
      params: [...params, query.pageSize, query.page * query.pageSize],
      method: 'objects',
    }) as unknown as Order[]
    return { items, totalCount: countRows[0].value }
  }
}

// Real Drizzle ORM query builder; its generated SQL is executed by the bounded MSW DB adapter.
export class OrderDao {
  private readonly db: ReturnType<typeof drizzle>

  constructor(execute: DbTransport) {
    this.db = drizzle(async (sql, params) => ({
      rows: await execute({ sql, params, method: 'all' }),
    }))
  }

  private filter(query: OrderQuery): SQL | undefined {
    const conditions: SQL[] = []
    if (query.status !== undefined) conditions.push(eq(ordersTable.status, query.status))
    if (query.fromDate && query.toDate) {
      conditions.push(gte(ordersTable.createdAt, query.fromDate + 'T00:00:00.000Z'))
      conditions.push(lt(ordersTable.createdAt, toExclusiveUtcDate(query.toDate)))
    }
    return conditions.length ? and(...conditions) : undefined
  }

  async selectPage(query: OrderQuery): Promise<Order[]> {
    return this.db.select().from(ordersTable)
      .where(this.filter(query))
      .orderBy(desc(ordersTable.createdAt), desc(ordersTable.id))
      .limit(query.pageSize)
      .offset(query.page * query.pageSize)
      .all()
  }

  async count(query: OrderQuery): Promise<number> {
    const rows = await this.db.select({ value: count() }).from(ordersTable)
      .where(this.filter(query)).all()
    return rows[0]?.value ?? 0
  }
}

export class OrderService {
  constructor(private readonly dao: OrderDao) {}
  // #region service-search
  async search(query: OrderQuery): Promise<OrderPage> {
    const [items, totalCount] = await Promise.all([
      this.dao.selectPage(query), this.dao.count(query),
    ])
    return { items, totalCount }
  }
  // #endregion service-search
}

function aiResponse<T>(data: T, totalCount: number | null) {
  return { code: 'OK', message: 'success', data, totalCount }
}
function response<T>(data: T): ApiResponse<T> {
  return { code: 'OK', message: 'success', data }
}

export function createController(variant: Variant, execute: DbTransport) {
  const repository = variant === 'ai-direct' ? new OrderRepository(execute) : undefined
  const service = variant === 'project-convention'
    ? new OrderService(new OrderDao(execute)) : undefined

  return async (request: Request): Promise<ApiResult> => {
    try {
      const url = new URL(request.url)
      if (url.pathname.endsWith('/status')) {
        const data = { service: 'synthetic-order-api', variant }
        return { status: 200, body: variant === 'ai-direct'
          ? aiResponse(data, null) : response(data) }
      }
      if (!url.pathname.endsWith('/orders')) {
        return { status: 404, body: { code: 'NOT_FOUND', message: 'Not found', data: null } }
      }
      const query = parseOrderQuery(url.searchParams)
      if (repository) {
        const page = await repository.search(query)
        return { status: 200, body: aiResponse(page.items, page.totalCount) }
      }
      if (service) return { status: 200, body: response(await service.search(query)) }
      throw new Error('No active variant')
    } catch (error) {
      if (error instanceof InvalidQueryError) {
        return { status: 400, body: { code: 'INVALID_QUERY', message: error.message, data: null } }
      }
      throw error // DB/ORM failures must not become a fake HTTP success
    }
  }
}
`})))()}var S;function C(){return(C=e((()=>{p(),t(),x(),S=a({__name:`SourceExcerpt`,props:{start:{},end:{}},setup(e){let{$slidev:t,$nav:r,$clicksContext:a,$clicks:o,$page:s,$renderContext:c,$frontmatter:u}=n(),d=e,p=b.split(`
`).slice(d.start-1,d.end).join(`
`);return(e,t)=>(i(),m(`pre`,null,l(f(p)),1))}})})))()}var w;function T(){return(T=e((()=>{C(),w=S})))()}var E,D,O,k;function A(){return(A=e((()=>{T(),p(),v(),t(),E={class:`slide`},D={class:`code-layout`},O={class:`code-panel`},k={__name:`slides.md__slidev_9`,setup(e){let{$slidev:t,$nav:a,$clicksContext:l,$clicks:p,$page:m,$renderContext:v,$frontmatter:b}=n();return l.setup(),(e,t)=>{let n=w;return i(),u(y,h(g(f(r)(f(b),8))),{default:o(()=>[s(` 09 `),d(`div`,E,[t[2]||=d(`div`,{class:`topline`},[d(`div`,{class:`eyebrow`},`chapter 02 / interface`),d(`div`,{class:`page`},`09 / 32`)],-1),t[3]||=d(`div`,{class:`section-title`},[d(`h2`,null,`一個方法，先把合作規格說清楚`),d(`p`,{class:`dek`},`簽章不是裝飾：它把輸入、輸出與責任畫出邊界。`)],-1),d(`div`,D,[d(`div`,O,[t[0]||=d(`div`,{class:`bar`},[d(`i`),d(`i`),d(`i`),d(`span`,{style:{"margin-left":`6px`}},`application.ts · service-search`)],-1),c(n,{start:78,end:87})]),t[1]||=d(`div`,{class:`annotation`},[d(`div`,{class:`tag`},`the interface`),d(`h3`,null,[d(`span`,{class:`accent`},`OrderQuery`),_(` 進來，`),d(`br`),d(`span`,{class:`yellow`},`OrderPage`),_(` 出去。`)]),d(`p`,null,`Consumer 不需要知道 DAO 如何產生 SQL；它只依賴穩定的型別與方法契約。`),d(`div`,{class:`pill-row`},[d(`span`,{class:`pill`},`Input`),d(`span`,{class:`pill`},`Output`),d(`span`,{class:`pill`},`Responsibility`)])],-1)]),t[4]||=d(`div`,{class:`footer`},[d(`span`,{class:`micro`},`code excerpt is imported from canonical source at build time`),d(`span`,{class:`micro`},`interface before implementation`)],-1)])]),_:1},16)}}}})))()}function j(){return(j=e((()=>{A()})))()}j();export{k as default};