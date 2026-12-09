import { guideLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  return (await guideLlms.serve('/llms-full.txt'))!;
}
