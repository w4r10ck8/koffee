#!/usr/bin/env python3
"""
Agent-Homebase Initializer
Resolves configuration tokens in skills, instructions, and agent files.
"""

import os
import re
import sys
import yaml
from pathlib import Path
from typing import Dict, Any, Set


def load_config(config_path: str) -> Dict[str, Any]:
    """Load and parse the project configuration."""
    with open(config_path, 'r') as f:
        return yaml.safe_load(f)


def flatten_config(config: Dict[str, Any], prefix: str = '') -> Dict[str, str]:
    """Flatten nested config into dot-notation tokens."""
    tokens = {}
    for key, value in config.items():
        token_key = f"{prefix}.{key}" if prefix else key
        if isinstance(value, dict):
            tokens.update(flatten_config(value, token_key))
        elif isinstance(value, (str, int, bool)):
            tokens[token_key] = str(value)
    return tokens


def resolve_tokens(content: str, tokens: Dict[str, str]) -> str:
    """Replace {{token}} placeholders with config values."""
    def replace_token(match):
        token = match.group(1)
        if token in tokens:
            return tokens[token]
        return match.group(0)  # Keep unresolved tokens as-is
    
    return re.sub(r'\{\{([^}]+)\}\}', replace_token, content)


def find_unresolved_tokens(content: str) -> Set[str]:
    """Find all unresolved {{token}} placeholders."""
    return set(re.findall(r'\{\{([^}]+)\}\}', content))


def process_directory(source_dir: Path, output_dir: Path, tokens: Dict[str, str]) -> tuple:
    """Process all files in a directory, resolving tokens."""
    processed = 0
    unresolved_tokens = set()
    
    if not source_dir.exists():
        return processed, unresolved_tokens
    
    output_dir.mkdir(parents=True, exist_ok=True)
    
    for file_path in source_dir.rglob('*.md'):
        relative_path = file_path.relative_to(source_dir)
        output_path = output_dir / relative_path
        output_path.parent.mkdir(parents=True, exist_ok=True)
        
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        resolved = resolve_tokens(content, tokens)
        unresolved_tokens.update(find_unresolved_tokens(resolved))
        
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(resolved)
        
        processed += 1
    
    return processed, unresolved_tokens


def main():
    """Main initialization flow."""
    config_path = 'project.config.yml'
    
    if len(sys.argv) > 1 and sys.argv[1] == '--config':
        config_path = sys.argv[2] if len(sys.argv) > 2 else config_path
    
    print(f"🔧 Agent-Homebase Initializer")
    print(f"📄 Loading config: {config_path}\n")
    
    # Load configuration
    try:
        config = load_config(config_path)
    except FileNotFoundError:
        print(f"❌ Error: {config_path} not found")
        sys.exit(1)
    except yaml.YAMLError as e:
        print(f"❌ Error parsing YAML: {e}")
        sys.exit(1)
    
    # Flatten config to tokens
    tokens = flatten_config(config)
    print(f"✓ Loaded {len(tokens)} configuration tokens\n")
    
    # Process directories
    base_path = Path('.github')
    resolved_path = Path('resolved')
    
    all_unresolved = set()
    
    print("📁 Processing files:")
    
    # Skills
    skills_processed, skills_unresolved = process_directory(
        base_path / 'skills', 
        resolved_path / 'skills', 
        tokens
    )
    print(f"  ✓ Skills: {skills_processed} files")
    all_unresolved.update(skills_unresolved)
    
    # Instructions
    instr_processed, instr_unresolved = process_directory(
        base_path / 'instructions',
        resolved_path / 'instructions',
        tokens
    )
    print(f"  ✓ Instructions: {instr_processed} files")
    all_unresolved.update(instr_unresolved)
    
    # Agents (if target includes VS Code)
    if config.get('editor', {}).get('target') in ['vscode', 'both']:
        agents_processed, agents_unresolved = process_directory(
            base_path / 'agents',
            resolved_path / 'agents',
            tokens
        )
        print(f"  ✓ Agents: {agents_processed} files")
        all_unresolved.update(agents_unresolved)
    
    print()
    
    # Report unresolved tokens
    if all_unresolved:
        print(f"⚠️  Warning: {len(all_unresolved)} unresolved tokens found:")
        for token in sorted(all_unresolved):
            print(f"    {{{{ {token} }}}}")
        print("\n💡 Add missing tokens to project.config.yml")
        sys.exit(1)
    else:
        print("✓ All tokens resolved successfully!")
        print(f"\n📦 Resolved files written to: {resolved_path.absolute()}")
        print("\nNext steps:")
        print("  1. Review resolved files in resolved/")
        print("  2. Copy to your project:")
        if config.get('editor', {}).get('target') in ['vscode', 'both']:
            print("     cp -r resolved/skills/* .github/skills/")
            print("     cp -r resolved/instructions/* .github/instructions/")
            print("     cp -r resolved/agents/* .github/agents/")
        else:
            print("     cp -r resolved/skills/* .github/skills/")
            print("     cp -r resolved/instructions/* .github/instructions/")


if __name__ == '__main__':
    main()
