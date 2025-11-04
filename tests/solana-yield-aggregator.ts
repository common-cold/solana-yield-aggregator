import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { SolanaYieldAggregator } from "../target/types/solana_yield_aggregator";
import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import { bs58 } from "@coral-xyz/anchor/dist/cjs/utils/bytes";
import { BN } from "bn.js";
import { ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddressSync, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { SYSTEM_PROGRAM_ID } from "@coral-xyz/anchor/dist/cjs/native/system";
import dotenv from "dotenv";
import { getDepositContext } from "./utils";


dotenv.config({ path: "./tests/.env" });

describe("solana-yield-aggregator", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.solanaYieldAggregator as Program<SolanaYieldAggregator>;

   // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const ownerKeypair = Keypair.fromSecretKey(bs58.decode(process.env.MAKER_KEYPAIR!));
  const usdcMint = new PublicKey("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU");
  // const takerKeypair = Keypair.fromSecretKey(bs58.decode(process.env.TAKER_KEYPAIR));
  // const mint = new PublicKey(process.env.MINT_ADDRESS);
  const decimals = new BN(10).pow(new BN(6));


  // const connection = new Connection("https://api.devnet.solana.com");
   const connection = new Connection("https://api.mainnet-beta.solana.com");

  console.log(program.programId);

  // it("Initialize Vault", async () => {
  //   console.log("INSIDE FUN = " + program.programId);
  //   const ownerUsdcAta = getAssociatedTokenAddressSync(usdcMint, ownerKeypair.publicKey, false, TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID);
    
  //   const vaultAccount = PublicKey.findProgramAddressSync(
  //     [Buffer.from("vault"), ownerKeypair.publicKey.toBuffer()],
  //     program.programId
  //   )[0];

  //   const vaultUsdcta = getAssociatedTokenAddressSync(usdcMint, vaultAccount, true, TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID);

  //   const tx = await program.methods
  //     .initializeUserVault(new BN(3).mul(decimals))
  //     .accounts({
  //       owner: ownerKeypair.publicKey,
  //       usdcMint: usdcMint,
  //       ownerUsdcAta: ownerUsdcAta,
  //       vaultAccount: vaultAccount,
  //       vaultUsdcAta: vaultUsdcta,
  //       systemProgram: SYSTEM_PROGRAM_ID,
  //       tokenProgram: TOKEN_PROGRAM_ID,
  //       associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID
  //     })
  //     .signers([ownerKeypair])
  //   .rpc();
  //   console.log("Your transaction signature", tx);
  // });

  // it("Deposit To Vault", async () => {
  //   const ownerUsdcAta = getAssociatedTokenAddressSync(usdcMint, ownerKeypair.publicKey, false, TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID);
    
  //   const vaultAccount = PublicKey.findProgramAddressSync(
  //     [Buffer.from("vault"), ownerKeypair.publicKey.toBuffer()],
  //     program.programId
  //   )[0];

  //   const vaultUsdcta = getAssociatedTokenAddressSync(usdcMint, vaultAccount, true, TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID);

  //   const tx = await program.methods
  //     .depositToUserVault(new BN(5).mul(decimals))
  //     .accounts({
  //       owner: ownerKeypair.publicKey,
  //       usdcMint: usdcMint,
  //       ownerUsdcAta: ownerUsdcAta,
  //       vaultAccount: vaultAccount,
  //       vaultUsdcAta: vaultUsdcta,
  //       systemProgram: SYSTEM_PROGRAM_ID,
  //       tokenProgram: TOKEN_PROGRAM_ID,
  //       associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID
  //     })
  //     .signers([ownerKeypair])
  //   .rpc();
  //   console.log("Your transaction signature", tx);
  // });
  
  it("Deposit to JupLend", async () => {
    const ownerUsdcAta = getAssociatedTokenAddressSync(usdcMint, ownerKeypair.publicKey, false, TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID);
    
    const vaultAccount = PublicKey.findProgramAddressSync(
      [Buffer.from("vault"), ownerKeypair.publicKey.toBuffer()],
      program.programId
    )[0];

    const vaultUsdcta = getAssociatedTokenAddressSync(usdcMint, vaultAccount, true, TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID);

    const context = await getDepositContext({
      asset: usdcMint,
      signer: ownerKeypair.publicKey,
    })

    console.log(JSON.stringify(context));

    // const [pda] = PublicKey.findProgramAddressSync(
    // [Buffer.from("f_token_mint"), usdcMint.toBuffer()],
    //   new PublicKey("7tjE28izRUjzmxC1QNXnNwcc4N82CNYCexf3k8mw67s3")
    // );

    // const [pda3] = PublicKey.findProgramAddressSync(
    //     [Buffer.from("f_token_mint"), usdcMint.toBuffer()],
    //       new PublicKey("jup3YeL8QhtSx1e253b2FDvsMNC87fDrgQZivbrndc9")
    // );

    // const [pda2] = PublicKey.findProgramAddressSync(
    // [Buffer.from("f_token_mint"), new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v").toBuffer()],
    //   new PublicKey("jup3YeL8QhtSx1e253b2FDvsMNC87fDrgQZivbrndc9")
    // );
    // console.log(pda);
    // console.log(pda2);
    // console.log(pda3);

    const tx = await program.methods
      .depositToJupLend(new BN(2).mul(decimals))
      .accounts({
        signer: ownerKeypair.publicKey,
        depositorTokenAccount: context.depositorTokenAccount,
        recipientTokenAmount: context.recipientTokenAccount,
        mint: context.mint,
        lendingAdmin: context.lendingAdmin,
        lending: context.lending,
        fTokenMint: context.fTokenMint,
        supplyTokenReservesLiquidity: context.supplyTokenReservesLiquidity,
        lendingSupplyPositionOnLiquidity: context.lendingSupplyPositionOnLiquidity,
        rateModel: context.rateModel,
        vault: context.vault,
        liquidity: context.liquidity,
        liquidityProgram: context.liquidityProgram,
        rewardsRateModel: context.rewardsRateModel,
        systemProgram: context.systemProgram,
        tokenProgram: context.tokenProgram,
        associatedTokenProgram: context.associatedTokenProgram,
        lendingProgram: new PublicKey("7tjE28izRUjzmxC1QNXnNwcc4N82CNYCexf3k8mw67s3")
      })
      .signers([ownerKeypair])
      .rpc();

    console.log("Your transaction signature", tx);
  });
});
