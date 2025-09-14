
import { NextRequest } from 'next/server';
import { 
  CrudOperations, 
  withErrorHandling, 
  parseQueryParams, 
  successResponse,
  errorResponse 
} from '@/lib/api-utils';
import { logApiRequest } from '@/lib/debug-log';

// Articles tablosu için CRUD operasyonları
const articlesCrud = new CrudOperations('articles');

// GET request - Makaleleri getir
export const GET = withErrorHandling(async (request: NextRequest) => {
  const { limit, offset } = parseQueryParams(request);
  logApiRequest(request, { limit, offset });

  // Sadece yayınlanmış makaleleri getir, en yeni önce
  const filters = { published: true };
  
  try {
    const data = await articlesCrud.findMany(filters, limit || 10, offset || 0);
    
    // Tarihe göre sırala (en yeni önce)
    const sortedData = data.sort((a: any, b: any) => 
      new Date(b.create_time).getTime() - new Date(a.create_time).getTime()
    );
    
    return successResponse(sortedData);
  } catch (error) {
    console.error('Articles fetch error:', error);
    return errorResponse('Failed to fetch articles');
  }
});
