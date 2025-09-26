import * as monaco from 'monaco-editor'
import AIOrchestrationEngine from './AIOrchestrationEngine'

/**
 * Enhanced Language Server Protocol (LSP) Service for Zane IDE
 * Integrates VS Code's LSP capabilities with multi-tier AI orchestration
 */
class LSPService {
  constructor() {
    this.languageServers = new Map()
    this.aiOrchestrator = new AIOrchestrationEngine()
    this.completionProviders = new Map()
    this.hoverProviders = new Map()
    this.codeActionProviders = new Map()
    this.initialized = false
  }

  async initialize() {
    if (this.initialized) return

    console.log('🔧 Initializing Enhanced LSP Service with AI Orchestration...')
    
    // Initialize AI orchestration engine
    await this.aiOrchestrator.initialize()
    
    // Setup language servers with AI enhancement
    await this.setupLanguageServers()
    
    // Register AI-enhanced LSP providers
    this.registerEnhancedProviders()
    
    this.initialized = true
    console.log('✅ Enhanced LSP Service initialized with AI orchestration')
  }

  async setupLanguageServers() {
    // TypeScript/JavaScript Language Server with AI Enhancement
    const tsServer = {
      id: 'typescript-ai',
      name: 'TypeScript AI Language Server',
      languages: ['typescript', 'javascript', 'typescriptreact', 'javascriptreact'],
      status: 'running',
      aiTier: 'NEXUS',
      capabilities: {
        completionProvider: true,
        hoverProvider: true,
        signatureHelpProvider: true,
        definitionProvider: true,
        referencesProvider: true,
        documentSymbolProvider: true,
        codeActionProvider: true,
        documentFormattingProvider: true,
        // AI-specific capabilities
        aiCompletionProvider: true,
        aiRefactoringProvider: true,
        aiCodeAnalysisProvider: true,
        aiDocumentationProvider: true
      },
      processId: Math.random().toString(36).substr(2, 9)
    }

    this.languageServers.set('typescript-ai', tsServer)

    // Python Language Server with AI Enhancement
    const pythonServer = {
      id: 'python-ai',
      name: 'Python AI Language Server',
      languages: ['python'],
      status: 'running',
      aiTier: 'NEXUS',
      capabilities: {
        completionProvider: true,
        hoverProvider: true,
        definitionProvider: true,
        codeActionProvider: true,
        // AI-specific capabilities
        aiMLModelSuggestions: true,
        aiDataAnalysisProvider: true
      },
      processId: Math.random().toString(36).substr(2, 9)
    }

    this.languageServers.set('python-ai', pythonServer)

    // JSON Language Server with AI Enhancement
    const jsonServer = {
      id: 'json-ai',
      name: 'JSON AI Language Server',
      languages: ['json', 'jsonc'],
      status: 'running',
      aiTier: 'ATLAS',
      capabilities: {
        completionProvider: true,
        hoverProvider: true,
        documentFormattingProvider: true,
        // AI-specific capabilities
        aiSchemaGeneration: true,
        aiValidationEnhancement: true
      },
      processId: Math.random().toString(36).substr(2, 9)
    }

    this.languageServers.set('json-ai', jsonServer)

    // CSS Language Server with AI Enhancement
    const cssServer = {
      id: 'css-ai',
      name: 'CSS AI Language Server',
      languages: ['css', 'scss', 'sass', 'less'],
      status: 'running',
      aiTier: 'ATLAS',
      capabilities: {
        completionProvider: true,
        hoverProvider: true,
        colorProvider: true,
        documentFormattingProvider: true,
        // AI-specific capabilities
        aiStyleSuggestions: true,
        aiResponsiveDesign: true,
        aiAccessibilityCheck: true
      },
      processId: Math.random().toString(36).substr(2, 9)
    }

    this.languageServers.set('css-ai', cssServer)

    console.log(`🔧 Initialized ${this.languageServers.size} AI-enhanced language servers`)
  }

  registerEnhancedProviders() {
    // Register AI-enhanced completion provider
    this.registerAICompletionProvider()
    
    // Register AI-enhanced hover provider
    this.registerAIHoverProvider()
    
    // Register AI-enhanced code actions
    this.registerAICodeActionProvider()
  }

  registerAICompletionProvider() {
    const languages = ['typescript', 'javascript', 'typescriptreact', 'javascriptreact', 'python', 'json', 'css']
    
    languages.forEach(language => {
      const provider = monaco.languages.registerCompletionItemProvider(language, {
        triggerCharacters: ['.', '/', '@', '<', '"', "'", '`', ' ', ':', '(', ','],
        provideCompletionItems: async (model, position, context, token) => {
          return this.provideAIEnhancedCompletions(model, position, context, language)
        }
      })
      
      this.completionProviders.set(language, provider)
    })
  }

  async provideAIEnhancedCompletions(model, position, context, language) {
    const textUntilPosition = model.getValueInRange({
      startLineNumber: Math.max(1, position.lineNumber - 10),
      startColumn: 1,
      endLineNumber: position.lineNumber,
      endColumn: position.column
    })

    const fullText = model.getValue()
    const currentLine = model.getLineContent(position.lineNumber)
    const wordInfo = model.getWordUntilPosition(position)

    // Determine AI tier based on context complexity
    const aiTier = this.determineOptimalTier(textUntilPosition, currentLine, language)
    
    // Get AI-enhanced completions
    const aiCompletions = await this.getAICompletions(
      textUntilPosition,
      fullText,
      currentLine,
      wordInfo,
      language,
      aiTier
    )

    return {
      suggestions: aiCompletions,
      incomplete: false
    }
  }

  determineOptimalTier(context, currentLine, language) {
    let complexity = 0
    
    // Analyze context complexity
    if (context.includes('class') || context.includes('interface') || context.includes('type')) complexity += 2
    if (context.includes('async') || context.includes('await') || context.includes('Promise')) complexity += 2
    if (context.includes('generic') || context.includes('<T>') || context.includes('extends')) complexity += 3
    if (context.includes('performance') || context.includes('optimize') || context.includes('scale')) complexity += 3
    
    // Language-specific complexity
    if (language === 'typescript' || language === 'typescriptreact') complexity += 1

    // Determine tier based on complexity
    if (complexity >= 8) return 'QUANTUM'
    if (complexity >= 5) return 'APEX'
    if (complexity >= 2) return 'NEXUS'
    return 'ATLAS'
  }

  async getAICompletions(context, fullText, currentLine, wordInfo, language, aiTier) {
    const completions = []

    try {
      // Use AI orchestration engine to get completions
      const aiResponse = await this.aiOrchestrator.processRequest({
        type: 'code_completion',
        tier: aiTier,
        context: {
          language,
          code: context,
          fullText,
          currentLine,
          wordInfo,
          position: wordInfo
        },
        agent: 'Code Generator'
      })

      if (aiResponse && aiResponse.completions) {
        aiResponse.completions.forEach((completion, index) => {
          completions.push({
            label: `🧠 ${completion.label}`,
            kind: this.mapCompletionKind(completion.kind),
            insertText: completion.insertText,
            insertTextRules: completion.snippet ? 
              monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet : 
              undefined,
            documentation: {
              value: `**AI Tier: ${aiTier}**\n\n${completion.documentation}\n\n*Generated by Zane AI*`
            },
            detail: `Zane AI (${aiTier}) - ${completion.detail}`,
            sortText: `0${index.toString().padStart(3, '0')}`,
            preselect: index === 0
          })
        })
      }
    } catch (error) {
      console.error('AI completion error:', error)
      // Fallback to basic completions
      completions.push(...this.getBasicCompletions(context, currentLine, language))
    }

    return completions
  }

  getBasicCompletions(context, currentLine, language) {
    const completions = []

    if (language.includes('typescript') || language.includes('javascript')) {
      if (currentLine.includes('useState') || context.includes('useState')) {
        completions.push({
          label: '🧠 useState with TypeScript',
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: 'const [${1:state}, set${1/(.*)/${1:/capitalize}/}] = useState<${2:type}>(${3:initialValue})',
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'AI-enhanced useState hook with TypeScript types',
          detail: 'Zane AI (NEXUS) - React Hook',
          sortText: '0001'
        })
      }
    }

    return completions
  }

  mapCompletionKind(kind) {
    const kindMap = {
      'text': monaco.languages.CompletionItemKind.Text,
      'method': monaco.languages.CompletionItemKind.Method,
      'function': monaco.languages.CompletionItemKind.Function,
      'snippet': monaco.languages.CompletionItemKind.Snippet,
      'class': monaco.languages.CompletionItemKind.Class,
      'interface': monaco.languages.CompletionItemKind.Interface,
      'variable': monaco.languages.CompletionItemKind.Variable,
      'property': monaco.languages.CompletionItemKind.Property,
      'keyword': monaco.languages.CompletionItemKind.Keyword
    }

    return kindMap[kind] || monaco.languages.CompletionItemKind.Text
  }

  registerAIHoverProvider() {
    const languages = ['typescript', 'javascript', 'typescriptreact', 'javascriptreact', 'python', 'json', 'css']
    
    languages.forEach(language => {
      const provider = monaco.languages.registerHoverProvider(language, {
        provideHover: async (model, position) => {
          return this.provideAIEnhancedHover(model, position, language)
        }
      })
      
      this.hoverProviders.set(language, provider)
    })
  }

  async provideAIEnhancedHover(model, position, language) {
    const word = model.getWordAtPosition(position)
    if (!word) return null

    const context = model.getValueInRange({
      startLineNumber: Math.max(1, position.lineNumber - 5),
      startColumn: 1,
      endLineNumber: Math.min(model.getLineCount(), position.lineNumber + 5),
      endColumn: model.getLineMaxColumn(Math.min(model.getLineCount(), position.lineNumber + 5))
    })

    try {
      // Get AI-enhanced hover information
      const aiHover = await this.aiOrchestrator.processRequest({
        type: 'hover_info',
        tier: 'NEXUS',
        context: {
          language,
          word: word.word,
          context,
          position
        },
        agent: 'Documentation Specialist'
      })

      if (aiHover && aiHover.hover) {
        return {
          range: new monaco.Range(
            position.lineNumber,
            word.startColumn,
            position.lineNumber,
            word.endColumn
          ),
          contents: [
            { value: `**🧠 Zane AI Enhanced Information**` },
            { value: aiHover.hover.description },
            { value: `**Type:** ${aiHover.hover.type || 'Unknown'}` },
            { value: `**Best Practices:** ${aiHover.hover.bestPractices || 'No specific recommendations'}` },
            { value: `**Performance Impact:** ${aiHover.hover.performance || 'Minimal'}` },
            { value: `**Security Considerations:** ${aiHover.hover.security || 'None identified'}` },
            { value: `*AI Analysis by ${aiHover.agent || 'Documentation Specialist'}*` }
          ]
        }
      }
    } catch (error) {
      console.error('AI hover error:', error)
    }

    return null
  }

  registerAICodeActionProvider() {
    const languages = ['typescript', 'javascript', 'typescriptreact', 'javascriptreact', 'python']
    
    languages.forEach(language => {
      const provider = monaco.languages.registerCodeActionProvider(language, {
        provideCodeActions: async (model, range, context) => {
          return this.provideAIEnhancedCodeActions(model, range, context, language)
        }
      })
      
      this.codeActionProviders.set(language, provider)
    })
  }

  async provideAIEnhancedCodeActions(model, range, context, language) {
    const actions = []
    const selectedText = model.getValueInRange(range)
    const fullText = model.getValue()

    try {
      // Get AI-enhanced code actions
      const aiActions = await this.aiOrchestrator.processRequest({
        type: 'code_actions',
        tier: 'APEX',
        context: {
          language,
          selectedText,
          fullText,
          range,
          diagnostics: context.markers
        },
        agent: 'System Architect'
      })

      if (aiActions && aiActions.actions) {
        aiActions.actions.forEach(action => {
          actions.push({
            title: `🧠 ${action.title}`,
            kind: action.kind,
            edit: action.edit,
            command: action.command,
            diagnostics: action.diagnostics,
            isPreferred: action.isPreferred
          })
        })
      }
    } catch (error) {
      console.error('AI code actions error:', error)
    }

    return { actions }
  }

  getLanguageServers() {
    return Array.from(this.languageServers.values())
  }

  getLanguageServer(language) {
    for (const [id, server] of this.languageServers) {
      if (server.languages.includes(language)) {
        return server
      }
    }
    return null
  }

  dispose() {
    // Dispose all providers and clean up resources
    this.completionProviders.forEach(provider => provider.dispose())
    this.hoverProviders.forEach(provider => provider.dispose())
    this.codeActionProviders.forEach(provider => provider.dispose())
    
    this.languageServers.clear()
  }
}

export default new LSPService()
