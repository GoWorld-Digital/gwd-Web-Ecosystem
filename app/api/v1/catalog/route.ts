import { catalog } from '../../../../lib/catalog'
export function GET() {
  return Response.json({items:catalog})
}
