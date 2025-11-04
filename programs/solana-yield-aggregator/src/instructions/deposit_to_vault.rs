use anchor_lang::prelude::*;
use anchor_lang::{account, InitSpace, Key, Result, Space, ToAccountInfo};

use anchor_spl::token::Token;
use anchor_spl::token_interface::{Mint, TokenAccount};
use anchor_spl::token_2022::{transfer_checked, TransferChecked};
use anchor_spl::{associated_token::AssociatedToken};

use crate::event::MessageEvent;
use crate::state::VaultAccount;

#[derive(Accounts)]
pub struct DepositToVault<'info> {
    
    #[account(mut)]
    pub owner: Signer<'info>,

    #[account(mut)]
    pub usdc_mint: InterfaceAccount<'info, Mint>,

    #[account(mut)]
    pub owner_usdc_ata: InterfaceAccount<'info, TokenAccount>,

    #[account(
        mut,
        seeds = [b"vault".as_ref(), owner.key().as_ref()],
        bump
    )]
    pub vault_account: Account<'info, VaultAccount>,

    #[account(
        mut,
        associated_token::mint = usdc_mint,
        associated_token::authority = vault_account,
        associated_token::token_program = token_program
    )]
    pub vault_usdc_ata: InterfaceAccount<'info, TokenAccount>,


    pub system_program: Program<'info, System>,
    pub token_program: Program<'info, Token>,
    pub associated_token_program: Program<'info, AssociatedToken>
    
}


impl<'info> DepositToVault<'info> {
    pub fn process(&mut self, amount: u64) -> Result<()> {
        emit!(MessageEvent {
            message: String::from("DepositToVault Ix started")
        });

        //transfer usdc from user's ata to vault's usdc ata
        let transfer_ctx = CpiContext::new(
            self.token_program.to_account_info(), 
            TransferChecked {
                from: self.owner_usdc_ata.to_account_info(),
                mint: self.usdc_mint.to_account_info(),
                to: self.vault_usdc_ata.to_account_info(),
                authority: self.owner.to_account_info()
            }
        );
        transfer_checked(
            transfer_ctx, 
            amount, 
            6
        )?;

        //add data in vault account
        let vault_account = &mut self.vault_account;
        vault_account.total_usdc_deposited += amount;

        Ok(())
    }
}