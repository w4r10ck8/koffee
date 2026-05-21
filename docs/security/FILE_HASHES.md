# File Integrity Hashes

Cryptographic hashes for tamper detection.

**Format version:** 1.0.0  
**Last updated:** 2026-05-21  
**Hash algorithm:** SHA256

---

## Tracked Files

Files from `security.tracked_files` config: `src/**/*.ts,src/**/*.tsx,public/**/*`

Format: `[hash] [filepath]`

---

<!-- @security updates this section on audit -->

No hashes yet — run `@security` to generate initial baseline.

---

## Verification

```bash
# Generate current hashes
find src public -type f \( -name "*.ts" -o -name "*.tsx" -o -path "public/*" \) -exec shasum -a 256 {} \;

# Compare against this file
diff <(sort docs/security/FILE_HASHES.md | grep -v "^#" | grep -v "^$") <(find src public -type f \( -name "*.ts" -o -name "*.tsx" -o -path "public/*" \) -exec shasum -a 256 {} \; | sort)
```
