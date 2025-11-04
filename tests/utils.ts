import { SYSTEM_PROGRAM_ID } from "@coral-xyz/anchor/dist/cjs/native/system";
import { ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddressSync, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { PublicKey, SYSVAR_INSTRUCTIONS_PUBKEY } from "@solana/web3.js";

const LENDING_PROGRAM_ID = new PublicKey("7tjE28izRUjzmxC1QNXnNwcc4N82CNYCexf3k8mw67s3");
const LIQUIDITY_PROGRAM_ID = new PublicKey("5uDkCoM96pwGYhAUucvCzLfm5UcjVRuxz6gH81RnRBmL");
const EARN_REWARDS_PROGRAM_ID = new PublicKey("68LHLkpgjAvo6Lgd9FT6KYEX4FWn1911EohSXxHYMFjc");



export async function getDepositContext({
  asset,
  signer,
}) {
  const lendingToken = getLendingToken(asset);
  const lending$1 = getLending(asset);
  const liquidityKey = getLiquidity();
  const tokenProgram = TOKEN_PROGRAM_ID
  return {
    signer,
    depositorTokenAccount: getAssociatedTokenAddressSync(
      asset,
      signer,
      false,
      tokenProgram
    ),
    recipientTokenAccount: getAssociatedTokenAddressSync(
      lendingToken,
      signer,
      false,
      tokenProgram
    ),
    lendingAdmin: getLendingAdmin(),
    lending: lending$1,
    mint: asset,
    fTokenMint: lendingToken,
    claimAccount: getClaimAccount(
      asset,
      getLendingAdmin()
    ),
    supplyTokenReservesLiquidity: getTokenReserveFromAsset(asset),
    borrowTokenReservesLiquidity: getTokenReserveFromAsset(asset),
    lendingSupplyPositionOnLiquidity: getUserSupplyPosition(
      asset,
      lending$1
    ),
    lendingBorrowPositionOnLiquidity: getUserBorrowPosition(
      asset,
      lending$1
    ),
    rateModel: getRateModel(asset),
    vault: getAssociatedTokenAddressSync(
      asset,
      liquidityKey,
      true,
      tokenProgram
    ),
    liquidity: liquidityKey,
    liquidityProgram: LIQUIDITY_PROGRAM_ID,
    rewardsRateModel: getLendingRewardsRateModel(asset),
    tokenProgram,
    associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
    systemProgram: SYSTEM_PROGRAM_ID,
    sysvarInstruction: SYSVAR_INSTRUCTIONS_PUBKEY
  };
}


const getLiquidity = () => {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("liquidity")],
    LIQUIDITY_PROGRAM_ID
  )[0];
};


const getLendingToken = (assetAddress) => {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("f_token_mint"), assetAddress.toBuffer()],
    LENDING_PROGRAM_ID
  );
  return pda;
};

const getLendingAdmin = () => {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("lending_admin")],
    LENDING_PROGRAM_ID
  );
  return pda;
};

const getLending = (assetAddress) => {
  const [pda] = PublicKey.findProgramAddressSync(
    [
      Buffer.from("lending"),
      assetAddress.toBuffer(),
      getLendingToken(assetAddress).toBuffer()
    ],
    LENDING_PROGRAM_ID
  );
  return pda;
};

const getClaimAccount = (assetAddress, user) => {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("user_claim"), user.toBuffer(), assetAddress.toBuffer()],
    LIQUIDITY_PROGRAM_ID
  );
  return pda;
};

const getLendingRewardsRateModel = (assetAddress) => {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("lending_rewards_rate_model"), assetAddress.toBuffer()],
    EARN_REWARDS_PROGRAM_ID
  );
  return pda;
};

const getTokenReserveFromAsset = (asset) => {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("reserve"), asset.toBuffer()],
    LIQUIDITY_PROGRAM_ID
  )[0];
};

const getUserSupplyPosition = (asset, protocol) => {
  return PublicKey.findProgramAddressSync(
    [
      Buffer.from("user_supply_position"),
      asset.toBuffer(),
      protocol.toBuffer()
    ],
    LIQUIDITY_PROGRAM_ID
  )[0];
};

const getUserBorrowPosition = (asset, protocol) => {
  return PublicKey.findProgramAddressSync(
    [
      Buffer.from("user_borrow_position"),
      asset.toBuffer(),
      protocol.toBuffer()
    ],
    LIQUIDITY_PROGRAM_ID
  )[0];
};

const getRateModel = (asset) => {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("rate_model"), asset.toBuffer()],
    LIQUIDITY_PROGRAM_ID
  )[0];
};