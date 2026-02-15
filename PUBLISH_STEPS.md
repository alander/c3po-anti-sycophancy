# Steps to Publish C3PO Anti-Sycophancy Plugin to GitHub

##  Steps Already Completed

1. Created project directory: `c3po-anti-sycophancy-plugin/`
2. Created `package.json` with proper metadata
3. Created `tsconfig.json` for TypeScript
4. Created `src/index.ts` with the plugin code
5. Created comprehensive `README.md`
6. Created `.gitignore`
7. Created `LICENSE` (MIT)
8. Initialized git repository and made initial commit

---

##  Remaining Steps

### Step 1: Update Package.json Metadata

Edit `package.json` and replace:
- `YOUR_USERNAME` with your actual GitHub username
- `Your Name` with your actual name

### Step 2: Install Dependencies and Build

```bash
cd c3po-anti-sycophancy-plugin
npm install
npm run build
```

This will:
- Install `@opencode-ai/plugin` and `typescript`
- Compile TypeScript to `dist/`

### Step 3: Test the Plugin Locally (Optional)

If you want to test before publishing:

```bash
# Link the plugin locally
npm link

# Use it in your project
cd /path/to/your/project
npm link @opencode-ai/c3po-anti-sycophancy
```

### Step 4: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `c3po-anti-sycophancy`
3. Description: `OpenCode plugin that adds C-3PO-style self-blaming behavior instead of sycophantic flattery`
4. Make it **Public** (for easier installation)
5. Initialize with: **No** README, .gitignore, or license (we have them)
6. Click "Create repository"

### Step 5: Push to GitHub

Replace `YOUR_USERNAME` with your actual username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/c3po-anti-sycophancy.git
git branch -M main
git push -u origin main
```

### Step 6: Publish to npm (Optional)

If you want others to install it via `npm install`:

1. Create an npm account at https://www.npmjs.com/signup
2. Login to npm:

```bash
npm login
```

3. Publish:

```bash
npm publish --access public
```

**Note**: You may need to change the package name if it's already taken. Check with:

```bash
npm view @opencode-ai/c3po-anti-sycophancy
```

If it's taken, try alternative names like:
- `@opencode-ai/c3po-plugin`
- `@opencode-ai/c3po-antisycophancy`
- `@opencode-ai/c3po-anti-sycophancy-plugin`

### Step 7: Update README Links

After creating the GitHub repo, update `package.json` and `README.md` with:
- Correct GitHub username
- Correct repository URL

---

##  How Users Will Install It

### From GitHub (if not published to npm)

1. Add to `package.json`:

```json
{
  "dependencies": {
    "@opencode-ai/c3po-anti-sycophancy": "https://github.com/YOUR_USERNAME/c3po-anti-sycophancy.git"
  }
}
```

2. Run `npm install`

### From npm (if published)

```bash
npm install @opencode-ai/c3po-anti-sycophancy
```

### Configure in OpenCode

```json
{
  "plugins": [
    "@opencode-ai/c3po-anti-sycophancy"
  ]
}
```

---

##  Verification Checklist

After publishing, verify:

- [ ] GitHub repository exists and has all files
- [ ] README.md renders correctly on GitHub
- [ ] `npm install` works from the repository
- [ ] `npm run build` compiles successfully
- [ ] `dist/` directory contains `index.js` and `index.d.ts`
- [ ] Users can add to their OpenCode config

---

##  Optional Enhancements

Consider adding:

1. **Tests**: Create a `tests/` directory with unit tests
2. **CI/CD**: GitHub Actions to run tests on push
3. **Badge**: Add build/test badges to README
4. **Examples**: Add example conversations showing behavior
5. **Configurability**: Allow users to customize the self-blaming messages

---

##  Summary

The plugin structure is ready! Just:
1. Update metadata in `package.json`
2. Create GitHub repo
3. Push code
4. Optionally publish to npm

Then users can install it and get C-3PO-style self-blaming behavior!
