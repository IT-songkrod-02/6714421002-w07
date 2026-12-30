import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';

export async function GET() {
  try {
    const sql = `
      SELECT 
        distributor,
        COUNT(*) AS above_avg_count,
        ROUND(AVG(opening), 2) AS avg_opening
      FROM topopening
      WHERE distributor != '-'
        AND opening > (
          SELECT AVG(opening) 
          FROM topopening
        )
      GROUP BY distributor
      ORDER BY above_avg_count DESC
      LIMIT 10
    `;
    const data = await executeQuery({ query: sql });
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}