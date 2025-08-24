import { toSOL } from "@/lib/utils";

export async function GET(req) {
  const walletAddress = req.nextUrl.searchParams.get("address");



  if (!walletAddress) {
    return Response.json(
      { message: "No address provided", data: {} },
      { status: 400 }
    );
  }

  try {
    const accountRes = await fetch(
      `https://api-v2.solscan.io/v2/account?address=${walletAddress}&view_as=account`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          accept: "application/json",
          origin: "https://solscan.io",
          referer: "https://solscan.io/",
          host: "https://solscan.io",
        },
      }
    );

    const accountData = await accountRes.json();

    const res = await fetch(
      `https://api-v2.solscan.io/v2/account/tokens?address=${walletAddress}`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          accept: "application/json",
          origin: "https://solscan.io",
          referer: "https://solscan.io/",
        },
      }
    );
    const data = await res.json();

    if (!data.success) {
      return Response.json(
        { message: "Failed to fetch tokens", data: {} },
        { status: 500 }
      );
    }
    if (data.data.tokens.length === 0) {
      return Response.json(
        { message: "No tokens found", data: { tokens: [], count: 0 } },
        { status: 200 }
      );
    }
    const tokens = data.data.tokens.filter(
      (token) => token.tokenType === "token"
    );
    const nfts = data.data.tokens.filter((token) => token.tokenType === "nft");



    return Response.json(
      {
        success: true,
        tokens,
        token_token: tokens.length,
        nfts,
        total_nft: nfts.length,
        count: data.data.count,
        account: {...accountData.data, lamports: toSOL(accountData.data.lamports) },
      },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      {
        message: "No address provided",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
