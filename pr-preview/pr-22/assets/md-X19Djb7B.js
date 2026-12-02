import{C as e,L as t,T as n,Y as r,_ as i,b as a,g as o,gt as s,mt as c,v as l,vt as u,x as d,y as f}from"./modules/shiki-gnUEOKw4.js";import{et as p,tt as m}from"./index-BU_ZP3bY.js";import{t as h}from"./slidev/default-C-vetYqK.js";var g=`import { and, count, desc, eq, gte, lt, type SQL } from 'drizzle-orm'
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
`,_=e({__name:`SourceExcerpt`,props:{start:{},end:{}},setup(e){let{$slidev:n,$nav:r,$clicksContext:i,$clicks:a,$page:o,$renderContext:s,$frontmatter:l}=m(),d=e,p=g.split(`
`).slice(d.start-1,d.end).join(`
`);return(e,n)=>(t(),f(`pre`,null,u(c(p)),1))}}),v={class:`slide`},y={class:`code-layout`},b={class:`code-panel`},x={__name:`slides.md__slidev_9`,setup(e){let{$slidev:u,$nav:f,$clicksContext:g,$clicks:x,$page:S,$renderContext:C,$frontmatter:w}=m();return g.setup(),(e,u)=>{let f=_;return t(),i(h,s(n(c(p)(c(w),8))),{default:r(()=>[l(` 09 `),o(`div`,v,[u[2]||=o(`div`,{class:`topline`},[o(`div`,{class:`eyebrow`},`chapter 02 / interface`),o(`div`,{class:`page`},`09 / 32`)],-1),u[3]||=o(`div`,{class:`section-title`},[o(`h2`,null,`一個方法，先把合作規格說清楚`),o(`p`,{class:`dek`},`簽章不是裝飾：它把輸入、輸出與責任畫出邊界。`)],-1),o(`div`,y,[o(`div`,b,[u[0]||=o(`div`,{class:`bar`},[o(`i`),o(`i`),o(`i`),o(`span`,{style:{"margin-left":`6px`}},`application.ts · service-search`)],-1),d(f,{start:78,end:87})]),u[1]||=o(`div`,{class:`annotation`},[o(`div`,{class:`tag`},`the interface`),o(`h3`,null,[o(`span`,{class:`accent`},`OrderQuery`),a(` 進來，`),o(`br`),o(`span`,{class:`yellow`},`OrderPage`),a(` 出去。`)]),o(`p`,null,`Consumer 不需要知道 DAO 如何產生 SQL；它只依賴穩定的型別與方法契約。`),o(`div`,{class:`pill-row`},[o(`span`,{class:`pill`},`Input`),o(`span`,{class:`pill`},`Output`),o(`span`,{class:`pill`},`Responsibility`)])],-1)]),u[4]||=o(`div`,{class:`footer`},[o(`span`,{class:`micro`},`code excerpt is imported from canonical source at build time`),o(`span`,{class:`micro`},`interface before implementation`)],-1)])]),_:1},16)}}};export{x as default};