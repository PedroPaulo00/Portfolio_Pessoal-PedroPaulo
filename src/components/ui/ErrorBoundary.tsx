import { Component, type ErrorInfo, type ReactNode } from 'react';
import { useI18n } from '../../i18n/I18n';
import { getLocale } from '../../i18n/locale';
import { ui } from '../../i18n/ui';
import './error-boundary.css';

interface ErrorBoundaryProps {
  readonly children: ReactNode;
  /** O que mostrar no lugar do que quebrou (null = some sem aviso). */
  readonly fallback: ReactNode;
  /** Nome no console, para saber onde foi o erro. */
  readonly scope: string;
  /** Chamado uma vez quando algo quebra (ex.: fechar o efeito que falhou). */
  readonly onError?: () => void;
}

/**
 * Isola falhas: se algo dentro dele quebrar (um erro de código ou uma parte do
 * site que não carregou, como um easter egg depois de um deploy novo), só essa
 * parte é trocada pelo `fallback`, em vez de a tela inteira ficar em branco.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, { readonly failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  override componentDidCatch(error: unknown, info: ErrorInfo): void {
    console.error(`[${this.props.scope}]`, error, info.componentStack);
    this.props.onError?.();
  }

  override render(): ReactNode {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Tela de erro geral (o site inteiro quebrou): aviso no estilo Aero e "Recarregar". */
export function CrashScreen() {
  // Fica fora do I18nProvider (que também pode ter quebrado): lê o idioma direto.
  const t = ui[getLocale()];
  return (
    <div className="crash" role="alert">
      <div className="crash__box">
        <h1 className="crash__title">{t.crash.title}</h1>
        <p>{t.crash.text}</p>
        <button type="button" className="aero-button aero-button--primary" onClick={() => window.location.reload()}>
          {t.crash.reload}
        </button>
      </div>
    </div>
  );
}

/** Erro numa seção: só o conteúdo da janela é trocado; o resto do site segue. */
export function SectionError() {
  const { t } = useI18n();
  return (
    <div className="empty-state" role="alert">
      <p className="empty-state__title">{t.crash.sectionTitle}</p>
      <p>{t.crash.sectionText}</p>
      <button type="button" className="aero-button" onClick={() => window.location.reload()}>
        {t.crash.reload}
      </button>
    </div>
  );
}
