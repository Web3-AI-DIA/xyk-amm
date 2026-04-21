// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

interface IAMM {
    function addLiquidity(address tokenA, address tokenB, uint256 amountADesired, uint256 amountBDesired) external returns (uint256 liquidity);
    function removeLiquidity(address tokenA, address tokenB, uint256 liquidity) external returns (uint256 amountA, uint256 amountB);
    function swapExactTokensIn(address tokenIn, uint256 amountIn, address tokenOut, uint256 amountOutMin) external returns (uint256 amountOut);
    // ...
}
