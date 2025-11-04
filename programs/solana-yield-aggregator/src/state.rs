use anchor_lang::prelude::*;
use anchor_lang::{account, InitSpace};

#[account]
#[derive(InitSpace)]
pub struct VaultAccount {
    pub owner: Pubkey,
    pub total_usdc_deposited: u64,
    pub allocation_jup_lend_bps: u16,
    pub allocation_kamino_bps: u16,
    pub last_allocation_ts: i64,
    pub bump: u8
}