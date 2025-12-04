# TypeScript Project Setup

A comprehensive TypeScript boilerplate with strict linting, formatting, and testing configurations. This setup eliminates the hassle of configuring TypeScript projects from scratch and provides a solid foundation for building scalable applications.

## ✨ Features

- **🔷 TypeScript** - Full TypeScript support with strict type checking
- **✅ Jest Testing** - Complete testing setup with Babel integration for seamless ESM support
- **🔍 ESLint** - Strict linting rules for code quality and consistency
- **💅 Prettier** - Automated code formatting with ESLint integration
- **🚀 Development Tools** - Fast development with `tsx` hot-reload
- **📦 ESM Support** - Modern ES modules configuration
- **🎯 Type Safety** - Strict TypeScript configuration for maximum type safety
- **🔧 Expandable** - Easily adaptable for Express, APIs, CLIs, and more

## 🎯 Why This Setup?

While TypeScript can be run with `tsc` or `tsx`, a complete development setup requires much more:

- **Jest + ESM Compatibility**: While Jest now supports ESM, it still has various issues in practice. This setup uses Babel to transpile ESM to CommonJS, making Jest work reliably every time.
- **Strict Linting & Formatting**: Consistent code style across your entire project with zero additional configuration needed.
- **Development Experience**: Pre-configured hot-reload, type-checking, and testing scripts out of the box.
- **Ready to Build**: Optimized TypeScript configuration ready for compilation and deployment.

## 📋 Prerequisites

- Node.js (v22 or higher recommended)
- npm or yarn package manager

## 🚀 Getting Started

### Installation

1. Clone this repository:

```bash
git clone https://github.com/Leoj030/ts-setup.git
cd ts-setup
```

2. Install dependencies:

```bash
npm install
```

### Development

Start development server with hot-reload:

```bash
npm run dev
```

Run type-checking in watch mode:

```bash
npm run dev:type-check
```

### Building

Build the project:

```bash
npm run build
```

Build and start in one command:

```bash
npm run build-start
```

### Testing

Run all tests:

```bash
npm test
```

### Linting & Formatting

Check for linting issues:

```bash
npm run lint
```

Auto-fix linting issues:

```bash
npm run lint:fix
```

Format code:

```bash
npm run format
```

Check code formatting:

```bash
npm run format:check
```

## 📁 Project Structure

```
ts-setup/
├── src/                  # Source files
│   ├── index.ts         # Application entry point
│   └── getHello.ts      # Example module
├── tests/               # Test files
├── dist/                # Compiled output (generated)
├── .prettierrc          # Prettier configuration
├── .prettierignore      # Prettier ignore patterns
├── eslint.config.js     # ESLint configuration
├── jest.config.js       # Jest configuration
├── babel.config.js      # Babel configuration (transpiles ESM to CJS for Jest)
├── tsconfig.json        # TypeScript configuration
└── package.json         # Project dependencies and scripts
```

## ⚙️ Configuration Details

### TypeScript (`tsconfig.json`)

- **Target**: ES2023
- **Module System**: NodeNext (ESM)
- **Strict Mode**: Enabled
- **Source Maps**: Enabled for debugging
- **Isolated Modules**: Enabled for faster compilation

### ESLint (`eslint.config.js`)

- TypeScript ESLint with recommended rules
- Prettier integration to prevent conflicts
- Jest plugin for test files
- Custom rules for TypeScript best practices
- Floating promise warnings
- Unused variable warnings

### Jest (`jest.config.js`)

- Babel transformation for TypeScript files (transpiles ESM to CJS)
- Node test environment
- Module name mapper for ESM imports
- Reliable testing experience without ESM compatibility issues

### Prettier (`.prettierrc`)

- Consistent code formatting
- Integrated with ESLint
- Auto-fix on save (recommended)

## 📜 Available Scripts

| Script                   | Description                              |
| ------------------------ | ---------------------------------------- |
| `npm run dev`            | Start development server with hot-reload |
| `npm run build`          | Compile TypeScript to JavaScript         |
| `npm run start`          | Run the compiled application             |
| `npm run build-start`    | Build and run in production mode         |
| `npm test`               | Run Jest tests                           |
| `npm run lint`           | Check for linting errors                 |
| `npm run lint:fix`       | Auto-fix linting errors                  |
| `npm run format`         | Format code with Prettier                |
| `npm run format:check`   | Check code formatting                    |
| `npm run dev:type-check` | Type-check in watch mode                 |

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🛠️ Built With

- [TypeScript](https://www.typescriptlang.org/) - Static type checking
- [Jest](https://jestjs.io/) - Testing framework
- [ESLint](https://eslint.org/) - Code linting
- [Prettier](https://prettier.io/) - Code formatting
- [Babel](https://babeljs.io/) - JavaScript compiler
- [tsx](https://github.com/esbuild-kit/tsx) - TypeScript execution engine

---

**Happy coding! 🎉**
