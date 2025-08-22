# KStayble - KRW Stablecoin Payment Gateway for Foreign Tourists

## Live Demo

🚀 **[View Live Demo](https://kstayble-wallet-bithumb-ideathon.vercel.app/)**

Experience the KStayble platform in action with our interactive demo featuring Korean food delivery integration, wallet functionality, and payment flows.

## Overview

KStayble is an all-in-one payment gateway application designed specifically for foreign tourists visiting Korea. The platform leverages KRW-based stablecoins to provide seamless payment experiences while addressing the fragmented payment infrastructure that currently inconveniences international visitors.

## Business Context

### Market Opportunity

Korea's tourism industry represents a significant economic opportunity:
- **Annual visitors**: Over 16 million foreign tourists
- **Market size**: Approximately 59 trillion KRW
- **Growth trajectory**: 11% increase in international tourist spending in 2024 ($16.7 billion USD)
- **Total tourism expenditure**: 58.75 trillion KRW (combining domestic and international spending)

### Current Pain Points

Foreign tourists face several structural challenges when visiting Korea:

1. **Fragmented Payment Systems**
   - Multiple payment methods required (cash, credit cards, transportation cards)
   - Complex currency exchange processes with high fees
   - Limited acceptance of foreign payment methods

2. **Restricted Access to Local Services**
   - Inability to use Korean-only applications (delivery apps, mobility services)
   - Identity verification barriers for foreign users
   - Language and localization issues

3. **Limited Data Analytics**
   - Difficulty distinguishing domestic vs. international spending patterns
   - Fragmented data across multiple payment platforms
   - Lack of actionable insights for tourism policy development

4. **Insufficient Marketing Channels**
   - Limited direct marketing channels to foreign tourists
   - Reliance on traditional marketing or overseas platforms
   - Absence of integrated digital marketing infrastructure

## Avalanche Blockchain Technical Specifications

KStayble leverages **Avalanche** with a dedicated **Avalanche Subnet**, providing optimal performance for high-frequency tourism transactions with enterprise-grade authority management.

### **Network Architecture**
- **Consensus**: Avalanche consensus with probabilistic finality achieving sub-second confirmation
- **Block Time**: ~2 seconds on C-Chain, customizable on Subnet
- **TPS**: 4,500+ transactions per second on C-Chain, higher throughput on custom Subnet
- **Gas Model**: Dynamic fee market with AVAX as native gas token

### **Dual-Chain Architecture**
- **Avalanche Subnet (Authority Layer)**: Private, access-controlled infrastructure for:
  - Passport verification and foreign user registration
  - Stablecoin minting and burning operations
  - Identity management and compliance data
  - Regulatory oversight and audit trails
- **Avalanche C-Chain (Public Layer)**: Public blockchain for:
  - DeFi protocol integrations and native yield farming
  - User deposits and crypto-to-stablecoin conversions
  - Cross-chain bridges and external protocol interactions
  - Public transaction transparency and decentralized governance

### **Technical Features**
- **EVM Compatibility**: Full Ethereum Virtual Machine support with Solidity ^0.8.x
- **Account Model**: Supports both Externally Owned Accounts (EOA) and Smart Contract Accounts
- **Fee Structure**: AVAX-based gas fees with subnet-specific token economics
- **JSON-RPC API**: Standard Ethereum-compatible API endpoints for both C-Chain and Subnet
- **Wallet Integration**: Native support for MetaMask, Core Wallet, and hardware wallets

### **Development Environment**
- **Mainnet**: Avalanche C-Chain (mainnet) with chainId 43114
- **Testnet**: Fuji C-Chain (testnet) with chainId 43113
- **Subnet**: Custom KStayble Subnet for authority operations
- **Block Explorer**: Snowtrace for transaction and contract verification
- **Faucet**: Available for testnet AVAX distribution

## Solution Architecture

### Core Technology Stack

**Frontend**
- Next.js 15.2.4
- React 19
- TypeScript
- Tailwind CSS
- Shadcn/UI Components

**Blockchain Infrastructure**
- **Avalanche Network**: Avalanche consensus with sub-second finality and EVM compatibility via C-Chain
- **Smart Contracts**: Solidity-based contracts deployed on Avalanche C-Chain (chainId 43114) and custom Subnet
- **Gas Optimization**: Fixed gas pricing model reducing transaction cost volatility
- **Wallet Integration**: Standard Web3 provider interface with MetaMask compatibility
- DID (Decentralized Identity) based wallet creation
- Cross-chain bridge technology for asset management

**Key Features**
- Passport-based deterministic wallet generation
- DID-based identity verification system
- Integration with major Korean service platforms
- NFT-based gamification and loyalty programs

### Technical Implementation

**Wallet Creation Process**
```
Passport Information (Number + DOB + Expiry) 
→ SHA256 Hash with Secret Key 
→ Private Key Generation 
→ Public Key Derivation 
→ Wallet Address Creation
```

**Payment Flow**
```
Tourist Registration → DID Wallet Creation → Stablecoin Purchase 
→ Integrated Service Usage → Data Collection → Analytics
```

## Platform Integrations

### Transportation & Mobility
- T-Money integration for public transportation
- Kakao T for taxi services
- SOCAR for car sharing

### Shopping & Delivery
- Baemin (Delivery) integration
- Olive Young (Beauty/Health products)
- Coupang (E-commerce)
- Naver Shopping

### Reservation Services
- NOL (Accommodation/Content)
- Catchtable (Restaurant reservations)
- SafeDoc (Medical services)

## Business Model

### Revenue Streams

1. **Transaction Fees**: Commission from integrated service platforms
2. **Digital Advertising**: Targeted advertising based on nationality data
3. **Data Analytics**: Anonymized tourism consumption data for institutions
4. **DID Integration Fees**: Wallet creation and identity verification services
5. **Breakage Revenue**: Unused voucher/stablecoin balances
6. **NFT Loyalty Programs**: Gamification-based tourism experiences

### User Journey Optimization

**Pre-Visit**: Planning and reservation through integrated platforms
**Arrival**: Instant wallet creation and currency exchange
**During Stay**: Unified payment system across all services
**Departure**: Remaining balance conversion to discount vouchers
**Return Visits**: Loyalty rewards and personalized marketing

## Data Privacy & Compliance

### Personal Information Protection
- Explicit consent collection for all data usage
- Separate consent for payment services vs. analytics
- Passport and foreign registration number handling protocols
- Defined data retention periods with automatic deletion
- Anonymous/pseudonymous data processing for public benefit

### Security Measures
- Secure blockchain architecture preventing unauthorized data access
- Personal information encryption and separated storage
- Regular security audits and compliance reviews
- Enterprise-grade security infrastructure

## Development & Deployment

### Getting Started

```bash
# Clone the repository
git clone [repository-url]

# Navigate to frontend directory
cd kstayble-wallet/kstayble-fe

# Install dependencies
npm install

# Start development server
npm run dev
```

### Project Structure

```
kstayble-wallet/
├── kstayble-fe/          # Next.js frontend application
├── kstayble-contracts/   # Smart contract implementations
└── README.md           # This file
```

### Environment Setup

The project uses Vite environment variable prefixing for configuration management. All environment variables should be prefixed with `VITE_` for proper loading.

## Future Roadmap

### Phase 1: Core Platform Development
- DID-based wallet system implementation
- Major service platform integrations
- Basic analytics and reporting

### Phase 2: Enhanced Features
- NFT-based loyalty programs
- Advanced gamification elements
- Expanded service integrations

### Phase 3: Scale & Expansion
- Multi-language support
- Regional service expansion
- Advanced AI-driven personalization

## Vision Statement

KStayble aims to modernize Korea's tourism payment infrastructure through blockchain technology. Built on Avalanche's proven network architecture with a dedicated Subnet for authority management, the platform enables seamless KRW stablecoin transactions for foreign tourists while providing data analytics for policy development.

Our mission is to create scalable digital payment infrastructure that enhances visitor experiences and supports Korea's tourism industry growth through efficient blockchain-based financial services.

## Contributing

This project represents a comprehensive solution for modernizing Korea's tourism payment infrastructure. Contributors should focus on maintaining the highest standards of security, user experience, and regulatory compliance.

For technical questions or contribution guidelines, please refer to the development documentation in each respective module.

---

*KStayble is not just an app for foreigners - it's infrastructure for Korea's future.*
