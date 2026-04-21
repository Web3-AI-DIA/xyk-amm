# XYK_AMM

A production-ready implementation of a Constant-Product Market Maker (CPMM) written in Solidity.

## Project Overview

This project provides a robust, gas-optimized implementation of an `x * y = k` constant-product AMM.

## How it Works

The AMM uses the `x * y = k` invariant, ensuring liquidity depth proportional to the geometric mean.

- **Constant Product Math**: `reserveA * reserveB = k`.
- **Fee Model**: A 0.3% fee is deducted from swaps to incentivize liquidity providers.
- **Slippage Protection**: Handled by passing `amountMin` parameters in swap functions.
- **TWAP Explanation**: Time-Weighted Average Price ensures accurate pricing against oracle manipulation.

## Setup Instructions

1. Install [Foundry](https://book.getfoundry.sh/).
2. Clone this repository.
3. Run `forge install` to install dependencies.

## Test Instructions

Run the test suite using Foundry:
```bash
forge test
```

## Deployment Instructions

Deploy the contracts using the provided scripts:
```bash
forge script script/Deploy.s.sol --rpc-url <YOUR_RPC_URL> --private-key <YOUR_PRIVATE_KEY> --broadcast
```

## Contracts

- `AMM.sol`: Core AMM logic.
- `LPToken.sol`: ERC-20 Liquidity Provider token.
- `Math.sol`: Library for fixed-point math and invariants.
