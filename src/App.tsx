import React, { useEffect, useMemo, useState } from 'react';
import { I18nProvider, useI18n } from './i18n';
import { ThemeProvider } from './lib/theme';
import {
  BUILTIN_METHODS,
  deleteCommunityMethod,
  loadCommunityMethods,
  saveCommunityMethod,
} from './data/methods';
import type { PedagogicalMethod } from './types/method';
import { Header, type NavTab } from './components/Header';
import { CatalogView } from './components/CatalogView';
import { MethodDetailView } from './components/MethodDetailView';
import { OfflinePrintKit } from './components/OfflinePrintKit';
import { ToolsHubView } from './components/ToolsHubView';
import { ContributeView } from './components/ContributeView';
import { ToolWorkspace } from './tools/ToolWorkspace';

type AppView =
  | { kind: 'catalog' }
  | { kind: 'tools' }
  | { kind: 'contribute' }
  | { kind: 'detail'; methodId: string; returnTab: NavTab }
  | { kind: 'tool'; methodId: string; returnTo: 'catalog' | 'tools' | 'detail' }
  | {
      kind: 'print';
      methodId: string;
      customTopic?: string;
      customTerms?: Array<{ term: string; def: string }>;
      returnView: 'catalog' | 'tools' | 'detail' | 'tool';
    };

const AppShell: React.FC = () => {
  const { t } = useI18n();
  const [communityMethods, setCommunityMethods] = useState<PedagogicalMethod[]>(() =>
    loadCommunityMethods()
  );
  const [view, setView] = useState<AppView>({ kind: 'catalog' });

  const allMethods = useMemo(
    () => [...communityMethods, ...BUILTIN_METHODS],
    [communityMethods]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view.kind, 'methodId' in view ? view.methodId : '']);

  const activeMethod = useMemo(() => {
    if (!('methodId' in view)) return undefined;
    return allMethods.find((m) => m.id === view.methodId);
  }, [allMethods, view]);

  const activeTab: NavTab =
    view.kind === 'tools' || view.kind === 'tool'
      ? 'tools'
      : view.kind === 'contribute'
        ? 'contribute'
        : 'catalog';

  const handleNavigate = (tab: NavTab) => {
    setView({ kind: tab });
  };

  const handleSaveCommunity = (method: PedagogicalMethod) => {
    const next = saveCommunityMethod(method);
    setCommunityMethods(next);
  };

  const handleDeleteCommunity = (id: string) => {
    const next = deleteCommunityMethod(id);
    setCommunityMethods(next);
    setView({ kind: 'catalog' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeTab={activeTab} onNavigate={handleNavigate} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-2">
        {view.kind === 'catalog' && (
          <CatalogView
            methods={allMethods}
            onSelectMethod={(m) => setView({ kind: 'detail', methodId: m.id, returnTab: 'catalog' })}
            onLaunchTool={(m) => setView({ kind: 'tool', methodId: m.id, returnTo: 'catalog' })}
            onOpenPrint={(m) => setView({ kind: 'print', methodId: m.id, returnView: 'catalog' })}
          />
        )}

        {view.kind === 'tools' && (
          <ToolsHubView
            methods={allMethods}
            onLaunchTool={(m) => setView({ kind: 'tool', methodId: m.id, returnTo: 'tools' })}
            onSelectMethod={(m) => setView({ kind: 'detail', methodId: m.id, returnTab: 'tools' })}
            onOpenPrint={(m) => setView({ kind: 'print', methodId: m.id, returnView: 'tools' })}
          />
        )}

        {view.kind === 'contribute' && (
          <ContributeView
            communityCount={communityMethods.length}
            onSaveMethod={handleSaveCommunity}
            onLaunchMethod={(m) => setView({ kind: 'tool', methodId: m.id, returnTo: 'catalog' })}
          />
        )}

        {view.kind === 'detail' && activeMethod && (
          <MethodDetailView
            method={activeMethod}
            onBack={() => setView({ kind: view.returnTab })}
            onLaunchOnline={() =>
              setView({ kind: 'tool', methodId: activeMethod.id, returnTo: 'detail' })
            }
            onOpenOfflinePrint={() =>
              setView({ kind: 'print', methodId: activeMethod.id, returnView: 'detail' })
            }
            onDeleteLocal={
              activeMethod.isCommunityLocal
                ? () => handleDeleteCommunity(activeMethod.id)
                : undefined
            }
          />
        )}

        {view.kind === 'tool' && activeMethod && (
          <ToolWorkspace
            method={activeMethod}
            onBack={() => {
              if (view.returnTo === 'detail') {
                setView({ kind: 'detail', methodId: activeMethod.id, returnTab: 'catalog' });
              } else {
                setView({ kind: view.returnTo });
              }
            }}
            onOpenPrint={(customTopic, customTerms) =>
              setView({
                kind: 'print',
                methodId: activeMethod.id,
                customTopic,
                customTerms,
                returnView: 'tool',
              })
            }
          />
        )}

        {view.kind === 'print' && activeMethod && (
          <OfflinePrintKit
            method={activeMethod}
            customTopic={view.customTopic}
            customTerms={view.customTerms}
            onClose={() => {
              if (view.returnView === 'tool') {
                setView({ kind: 'tool', methodId: activeMethod.id, returnTo: 'catalog' });
              } else if (view.returnView === 'detail') {
                setView({ kind: 'detail', methodId: activeMethod.id, returnTab: 'catalog' });
              } else {
                setView({ kind: view.returnView });
              }
            }}
          />
        )}
      </main>

      <footer className="no-print max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-2xl bg-[#EFEDE6] px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4E5563]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-academic font-bold text-[#181A1F]">{t.app.brand}</span>
            <span>·</span>
            <span>{t.app.openSourceBadge}</span>
          </div>
          <div className="font-mono-tabular text-[11px] text-[#767D8A]">
            {t.app.savedOfflineNote}
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => (
  <ThemeProvider>
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  </ThemeProvider>
);

export default App;
