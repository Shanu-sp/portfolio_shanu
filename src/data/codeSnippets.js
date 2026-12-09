/**
 * VS Code Dark+ syntax token palette and pre-tokenized snippets
 * for the left (backend/AI) and right (frontend/UI) ambient code rails.
 */
export const TOKEN_COLORS = {
  kw: '#569CD6',
  ctrl: '#C586C0',
  type: '#4EC9B0',
  fn: '#DCDCAA',
  var: '#9CDCFE',
  prop: '#9CDCFE',
  str: '#CE9178',
  num: '#B5CEA8',
  cmt: '#6A9955',
  op: '#D4D4D4',
  brk: '#FFD700',
};

const t = (type, text) => ({ type, text });

const line = (tokens, ghostAt = null) => ({
  tokens,
  length: tokens.reduce((sum, tok) => sum + tok.text.length, 0),
  ghostAt,
});

export const LEFT_CODE_SNIPPETS = [
  {
    id: 'rag-pipeline',
    accent: 'sky',
    lines: [
      line([t('cmt', '// rag_pipeline.py • FastAPI + pgvector')]),
      line([t('ctrl', 'from'), t('op', ' '), t('var', 'fastapi'), t('op', ' '), t('ctrl', 'import'), t('op', ' '), t('type', 'APIRouter')]),
      line([t('ctrl', 'from'), t('op', ' '), t('var', 'gemini'), t('op', ' '), t('ctrl', 'import'), t('op', ' '), t('fn', 'embed_query')]),
      line([]),
      line([t('var', 'router'), t('op', ' = '), t('type', 'APIRouter'), t('brk', '('), t('prop', 'prefix'), t('op', '='), t('str', '"/rag"'), t('brk', ')')]),
      line([]),
      line([t('ctrl', '@router.post'), t('brk', '('), t('str', '"/ask"'), t('brk', ')')]),
      line([t('kw', 'async def'), t('op', ' '), t('fn', 'query_docs'), t('brk', '('), t('var', 'prompt'), t('op', ': '), t('type', 'str'), t('brk', ')'), t('op', ':')]),
      line([t('op', '  '), t('var', 'vec'), t('op', ' = '), t('ctrl', 'await'), t('op', ' '), t('fn', 'embed_query'), t('brk', '('), t('var', 'prompt'), t('brk', ')')], 16),
      line([t('op', '  '), t('var', 'hits'), t('op', ' = '), t('ctrl', 'await'), t('op', ' '), t('var', 'pg'), t('op', '.'), t('fn', 'hybrid_search'), t('brk', '(')], 18),
      line([t('op', '    '), t('prop', 'vector'), t('op', '='), t('var', 'vec'), t('op', ', '), t('prop', 'top_k'), t('op', '='), t('num', '5')]),
      line([t('op', '  '), t('brk', ')')]),
      line([t('op', '  '), t('var', 'ctx'), t('op', ' = '), t('fn', 'rank_chunks'), t('brk', '('), t('var', 'hits'), t('brk', ')')]),
      line([t('op', '  '), t('ctrl', 'return'), t('op', ' '), t('ctrl', 'await'), t('op', ' '), t('fn', 'stream_answer'), t('brk', '('), t('var', 'ctx'), t('brk', ')')], 20),
    ],
  },
  {
    id: 'django-service',
    accent: 'emerald',
    lines: [
      line([t('cmt', '// checkout_service.py • Atomic Order')]),
      line([t('ctrl', 'from'), t('op', ' '), t('var', 'django.db'), t('op', ' '), t('ctrl', 'import'), t('op', ' '), t('var', 'transaction')]),
      line([t('ctrl', 'from'), t('op', ' .'), t('var', 'models'), t('op', ' '), t('ctrl', 'import'), t('op', ' '), t('type', 'Order'), t('op', ', '), t('type', 'Cart')]),
      line([]),
      line([t('ctrl', '@transaction.atomic')]),
      line([t('kw', 'def'), t('op', ' '), t('fn', 'place_order'), t('brk', '('), t('var', 'user'), t('op', ', '), t('var', 'cart_id'), t('brk', ')'), t('op', ':')]),
      line([t('op', '  '), t('var', 'cart'), t('op', ' = '), t('type', 'Cart'), t('op', '.'), t('var', 'objects'), t('op', '.'), t('fn', 'select_for_update'), t('brk', '()')], 22),
      line([t('op', '  '), t('var', 'items'), t('op', ' = '), t('var', 'cart'), t('op', '.'), t('fn', 'validate_stock'), t('brk', '()')]),
      line([t('op', '  '), t('var', 'order'), t('op', ' = '), t('type', 'Order'), t('op', '.'), t('var', 'objects'), t('op', '.'), t('fn', 'create'), t('brk', '(')], 19),
      line([t('op', '    '), t('prop', 'user'), t('op', '='), t('var', 'user'), t('op', ', '), t('prop', 'paid'), t('op', '='), t('kw', 'True')]),
      line([t('op', '  '), t('brk', ')')]),
      line([t('op', '  '), t('fn', 'sync_inventory'), t('brk', '('), t('var', 'items'), t('brk', ')')]),
      line([t('op', '  '), t('ctrl', 'return'), t('op', ' '), t('var', 'order')]),
    ],
  },
];

export const RIGHT_CODE_SNIPPETS = [
  {
    id: 'agent-stream',
    accent: 'violet',
    lines: [
      line([t('cmt', '// useAgentStream.ts • React 18')]),
      line([t('ctrl', 'import'), t('op', ' '), t('brk', '{'), t('op', ' '), t('fn', 'useState'), t('op', ', '), t('fn', 'useCallback'), t('op', ' '), t('brk', '}'), t('op', ' '), t('ctrl', 'from'), t('op', ' '), t('str', "'react'")]),
      line([]),
      line([t('ctrl', 'export'), t('op', ' '), t('kw', 'function'), t('op', ' '), t('fn', 'useAgentStream'), t('brk', '() {')]),
      line([t('op', '  '), t('kw', 'const'), t('op', ' '), t('brk', '['), t('var', 'tokens'), t('op', ', '), t('fn', 'setTokens'), t('brk', ']'), t('op', ' = '), t('fn', 'useState'), t('brk', '('), t('str', "''"), t('brk', ')')]),
      line([t('op', '  '), t('kw', 'const'), t('op', ' '), t('brk', '['), t('var', 'live'), t('op', ', '), t('fn', 'setLive'), t('brk', ']'), t('op', ' = '), t('fn', 'useState'), t('brk', '('), t('kw', 'false'), t('brk', ')')]),
      line([]),
      line([t('op', '  '), t('kw', 'const'), t('op', ' '), t('fn', 'ask'), t('op', ' = '), t('fn', 'useCallback'), t('brk', '('), t('kw', 'async'), t('op', ' '), t('brk', '('), t('var', 'q'), t('op', ': '), t('type', 'string'), t('brk', ') => {')]),
      line([t('op', '    '), t('fn', 'setLive'), t('brk', '('), t('kw', 'true'), t('brk', ')')]),
      line([t('op', '    '), t('kw', 'const'), t('op', ' '), t('var', 'res'), t('op', ' = '), t('ctrl', 'await'), t('op', ' '), t('fn', 'fetch'), t('brk', '('), t('str', "'/api/ask'"), t('brk', ')')], 21),
      line([t('op', '    '), t('kw', 'const'), t('op', ' '), t('var', 'data'), t('op', ' = '), t('ctrl', 'await'), t('op', ' '), t('var', 'res'), t('op', '.'), t('fn', 'json'), t('brk', '()')]),
      line([t('op', '    '), t('fn', 'setTokens'), t('brk', '('), t('var', 'data'), t('op', '.'), t('prop', 'answer'), t('brk', ')')], 18),
      line([t('op', '    '), t('fn', 'setLive'), t('brk', '('), t('kw', 'false'), t('brk', ')')]),
      line([t('op', '  '), t('brk', '}, [])')]),
      line([t('op', '  '), t('ctrl', 'return'), t('op', ' '), t('brk', '{'), t('op', ' '), t('var', 'tokens'), t('op', ', '), t('var', 'live'), t('op', ', '), t('var', 'ask'), t('op', ' '), t('brk', '}')]),
      line([t('brk', '}')]),
    ],
  },
  {
    id: 'ui-component',
    accent: 'sky',
    lines: [
      line([t('cmt', '// MotionDock.tsx • Glass UI')]),
      line([t('ctrl', 'export'), t('op', ' '), t('kw', 'const'), t('op', ' '), t('type', 'MotionDock'), t('op', ' = '), t('brk', '({'), t('op', ' '), t('var', 'items'), t('op', ' '), t('brk', '}) => {')]),
      line([t('op', '  '), t('kw', 'const'), t('op', ' '), t('brk', '['), t('var', 'active'), t('op', ', '), t('fn', 'setActive'), t('brk', ']'), t('op', ' = '), t('fn', 'useState'), t('brk', '('), t('num', '0'), t('brk', ')')]),
      line([]),
      line([t('op', '  '), t('ctrl', 'return'), t('op', ' '), t('brk', '(')]),
      line([t('op', '    '), t('op', '<'), t('type', 'motion.nav'), t('op', ' '), t('prop', 'initial'), t('op', '='), t('brk', '{{'), t('op', ' '), t('prop', 'y'), t('op', ': '), t('num', '-12'), t('op', ' '), t('brk', '}}>')], 20),
      line([t('op', '      '), t('brk', '{'), t('var', 'items'), t('op', '.'), t('fn', 'map'), t('brk', '(('), t('var', 'tab'), t('op', ', '), t('var', 'i'), t('brk', ') => (')]),
      line([t('op', '        '), t('op', '<'), t('kw', 'button'), t('op', ' '), t('prop', 'key'), t('op', '='), t('brk', '{'), t('var', 'tab'), t('op', '.'), t('prop', 'id'), t('brk', '}')]),
      line([t('op', '          '), t('prop', 'onClick'), t('op', '='), t('brk', '{() => '), t('fn', 'setActive'), t('brk', '('), t('var', 'i'), t('brk', ')}')], 24),
      line([t('op', '          '), t('prop', 'className'), t('op', '='), t('str', '"text-zinc-200"')]),
      line([t('op', '        '), t('op', '>')]),
      line([t('op', '          '), t('brk', '{'), t('var', 'tab'), t('op', '.'), t('prop', 'label'), t('brk', '}')]),
      line([t('op', '        '), t('op', '</'), t('kw', 'button'), t('op', '>')]),
      line([t('op', '      '), t('brk', '))}')]),
      line([t('op', '    '), t('op', '</'), t('type', 'motion.nav'), t('op', '>')]),
      line([t('op', '  '), t('brk', ')')]),
      line([t('brk', '}')]),
    ],
  },
];
