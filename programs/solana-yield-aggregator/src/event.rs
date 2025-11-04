use anchor_lang::prelude::*;

#[event]
pub struct MessageEvent {
    pub message: String,
}