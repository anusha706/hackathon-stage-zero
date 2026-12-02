export function GET() {
  return Response.json({
    status: 'ok',
    teamId: 'solo-practice',
    message: 'Backend connected successfully!'
  });
}