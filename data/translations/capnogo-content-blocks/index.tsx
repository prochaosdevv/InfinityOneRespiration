import type { Language } from '@/context/language-context'
import type { ContentBlocksData } from './types'
import { EN_CONTENT_BLOCKS } from './en'
import es from './es'
import fr from './fr'
import de from './de'
import it from './it'
import pt from './pt'
import ptBR from './pt-BR'
import nl from './nl'
import pl from './pl'
import ru from './ru'
import ja from './ja'
import zhHans from './zh-Hans'
import zhHant from './zh-Hant'
import ko from './ko'
import ar from './ar'
import he from './he'
import tr from './tr'
import th from './th'
import vi from './vi'
import id from './id'
import fil from './fil'
import sv from './sv'
import no from './no'
import da from './da'
import fi from './fi'
import cs from './cs'
import hu from './hu'
import ro from './ro'
import bg from './bg'
import hr from './hr'
import el from './el'
import sk from './sk'
import sl from './sl'

export type { ContentBlocksData, SystemDetailLabels } from './types'

// Per-language content-block overrides. Populate a language's entry with
// only the block ids that have been translated for it — anything not
// listed here (including entire languages) falls back to EN_CONTENT_BLOCKS
// automatically via getContentBlocks().
const TRANSLATED_CONTENT_BLOCKS: Partial<Record<Language, Partial<ContentBlocksData>>> = {
  es,
  fr,
  de,
  it,
  pt,
  'pt-BR': ptBR,
  nl,
  pl,
  ru,
  ja,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  ko,
  ar,
  he,
  tr,
  th,
  vi,
  id,
  fil,
  sv,
  no,
  da,
  fi,
  cs,
  hu,
  ro,
  bg,
  hr,
  el,
  sk,
  sl,
}

export function getContentBlocks(language: Language): ContentBlocksData {
  const overrides = TRANSLATED_CONTENT_BLOCKS[language]
  if (!overrides) return EN_CONTENT_BLOCKS
  return { ...EN_CONTENT_BLOCKS, ...overrides }
}
