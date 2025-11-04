use anchor_lang::prelude::*;

declare_id!("B1HTfF5SVNzs3vXsz6hMzy2cqdyMvzg87nYeCZpnhvNd");

pub mod cpi;
pub mod instructions;
pub mod state;
pub mod event;
use crate::instructions::*;

#[program]
pub mod solana_yield_aggregator {
    use super::*;

    pub fn initialize_user_vault<'info> (ctx: Context<'_, '_, '_, 'info, InitializeVault<'info>>, amount: u64) -> Result<()> {
        ctx.accounts.process(amount, ctx.bumps.vault_account)
    }

    pub fn deposit_to_user_vault<'info> (ctx: Context<'_, '_, '_, 'info, DepositToVault<'info>>, amount: u64) -> Result<()> {
        ctx.accounts.process(amount)
    }

    pub fn deposit_to_jup_lend<'info> (ctx: Context<'_, '_, '_, 'info, DepositToJuplend<'info>>, amount: u64) -> Result<()> {
        ctx.accounts.process(amount)
    }
}

