export async function GET(request){
  const url = new URL(request.url)
  const offset = url.searchParams.get("offset")

  const myoffset = 300;
  const theiroffset = -offset //i added - so later when i subtract it get - x - = + and - x + = -
  const difference = (theiroffset - myoffset) / 60
  return Response.json({
    difference: difference
  })

}
