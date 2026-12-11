import { RelatedViews } from '../unified/Workspace'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type JSX } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { UNIFIED_SCREENS } from '../unified/Unified'
import NavigationTree from './NavigationTree'
import '../../../../docs/design/console/tokens/tokens.css'
import '../styles.css'
import './shell.css'
import '../design/theme-tokens.css'
import '../design/workspace-v55.css'
import '../design/sidebar-v55.css'
import { useAuth } from '../contexts/AuthContext'
import { approvalsApi, casesApi, consoleApi } from '../services/api'
import { Icon } from '../shared/icons'
import { PageHead } from '../shared/PageHead'
import { OverlayHost } from '../shared/ui'
import type { ConsoleScreenKey } from '../data/data'
import { ExtensionProvider, useExtensions } from '../extensions/ExtensionProvider'
import ExtensionHost from '../extensions/ExtensionHost'
import { useColorScheme } from '../contexts/ColorSchemeContext'
import CaseDrawer from './CaseDrawer'
import { heldCase, holdCase } from './heldCase'
import Chat from './Chat'
import { DOCK_MIN, DOCK_WIDTH, useDockWidth } from './useDockWidth'
import CommandBar from './CommandBar'
import DevModeWarning from './DevModeWarning'
import UserMenu from './UserMenu'
import DemoPersonaControl from '../integration/DemoPersonaControl'
import { fetchPersona } from '../integration/persona-client'
import ConfirmItHost from './ConfirmItDialog'
import RuleHealthBell from './RuleHealthBell'
import { landingScreen } from './landing'
import ErrorBoundary from './ErrorBoundary'
import { ToastProvider } from './toast'
import SignInWatch from './SignInWatch'
import { useDesktopNotifications } from './useDesktopNotifications'
import { useNavPrefs, writeNavPrefs } from './navPrefs'
import { useConsoleNav } from './consoleNav'
import type { ChatAgent, ChatSeed, ConsoleScreenGoOptions, ConsoleScreenProps, SeedDocument, SettingsSectionKey } from '../shared/types'
import DashboardScreen from '../screens/dashboard/DashboardScreen'
import DetectionsScreen from '../screens/detections/DetectionsScreen'
import CasesScreen from '../screens/cases/CasesScreen'
import MetricsScreen from '../screens/metrics/MetricsScreen'
import WorkflowsScreen from '../screens/workflows/WorkflowsScreen'
import MedicScreen from '../screens/medic/MedicScreen'
import SupervisoryScreen from '../screens/supervisory/SupervisoryScreen'
import HealthScreen from '../screens/health/HealthScreen'
import HomeScreen from '../screens/home/HomeScreen'
import ReportScreen from '../screens/report/ReportScreen'
import ReviewScreen from '../screens/review/ReviewScreen'
import SettingsScreen from '../screens/settings/SettingsScreen'
import NotFoundScreen from '../screens/notfound/NotFoundScreen'
import OverviewScreen from '../screens/overview/OverviewScreen'
import TriageScreen from '../screens/triage/TriageScreen'
import { authBypassed, type HealthRead } from './statusLine'

const SCREENS: Record<ConsoleScreenKey, (props: ConsoleScreenProps) => JSX.Element> = {
  overview: OverviewScreen,
  triage: TriageScreen,
  dashboard: DashboardScreen,
  detections: DetectionsScreen,
  home: HomeScreen,
  cases: CasesScreen,
  metrics: MetricsScreen,
  workflows: WorkflowsScreen,
  health: HealthScreen,
  medic: MedicScreen,
  supervisory: SupervisoryScreen,
  report: ReportScreen,
  review: ReviewScreen,
  settings: SettingsScreen,
}

/** What a widened dock leaves of the page beside it. */
const PAGE_MIN = 320
/** The vertical bar's widths; keep in step with .vg-nav.vertical in shell.css. */
const NAV_W = 302
const NAV_W_COMPACT = 255
const NAV_W_COLLAPSED = 74
/** Below this the vertical bar renders collapsed; at or under TOP_MAX the top bar is used. */
const NAV_TOP_MAX = 900

export default function SocConsole() {
  return (
    <ExtensionProvider>
      <SocConsoleInner />
    </ExtensionProvider>
  )
}

function SocConsoleInner() {
  const navigate = useNavigate()
  const { hasPermission, user } = useAuth()
  const { screen } = useParams<{ screen?: string }>()
  const location = useLocation()
  const { mountPoints, loading: extLoading } = useExtensions()
  const { titles, screenPerms, visibleNav } = useConsoleNav()

  // built-ins win, so an extension can't shadow a core screen
  const screens = useMemo(() => {
    const screens: Record<string, (p: ConsoleScreenProps) => JSX.Element> = { ...SCREENS, ...UNIFIED_SCREENS }
    for (const { ext, mount } of mountPoints) {
      if (screens[mount.key]) continue
      screens[mount.key] = (p: ConsoleScreenProps) => (
        <ExtensionHost {...p} ext={ext} mount={mount} />
      )
    }
    return screens
  }, [mountPoints])

  // while manifests load, a deep-linked extension tab shows loading rather than
  // flashing 404
  const valid = screen !== undefined && screen in screens
  const landing = landingScreen(hasPermission)
  const landingLabel = landing === 'home' ? 'Home' : 'Overview'
  const current: string = valid ? (screen as string) : landing
  const resolvingExtension = !valid && screen !== undefined && extLoading
  const currentPerm = valid ? screenPerms[current] : undefined
  const allowed = !currentPerm || hasPermission(currentPerm)

  const { scheme } = useColorScheme()
  const [chatOpen, setChatOpen] = useState(false)
  const dock = useDockWidth()
  const [dockFull, setDockFull] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const sidebarRef = useRef<HTMLElement>(null)
  const closeMobileNav = useCallback(() => {setMobileNavOpen(false);requestAnimationFrame(()=>mobileToggle.current?.focus())},[])
  const [health, setHealth] = useState<HealthRead | null>(null)
  const bypassed = authBypassed(health)
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window === 'undefined' ? 1440 : window.innerWidth,
  )
  const userId = user?.user_id
  const navPrefs = useNavPrefs(userId)
  const [chatSeed, setChatSeed] = useState<ChatSeed | null>(null)
  const [caseSeed, setCaseSeed] = useState<ChatSeed | null>(null)
  const drawerCase = heldCase(location.state)
  const latestLocation = useRef(location)
  latestLocation.current = location
  const setDrawerCase = useCallback(
    (id: string | null) => {
      const { pathname, search, hash, state } = latestLocation.current
      navigate({ pathname, search, hash }, { replace: true, state: holdCase(state, id) })
    },
    [navigate],
  )
  const [fill, setFill] = useState<{ text: string; seq: number } | null>(null)
  const fillCommand = useCallback((text: string) => setFill((prev) => ({ text, seq: (prev?.seq ?? 0) + 1 })), [])
  // One bar. Its DOM holder moves between the header and Home; the component does not remount.
  const [commandHolder] = useState(() => {
    const el = document.createElement('div')
    el.className = 'vg-command-holder'
    return el
  })
  const [commandHost, setCommandHost] = useState<HTMLElement | null>(null)
  const [headerSlot, setHeaderSlot] = useState<HTMLDivElement | null>(null)
  const onCommandHost = useCallback((node: HTMLElement | null) => setCommandHost(node), [])
  const onHeaderSlot = useCallback((node: HTMLDivElement | null) => setHeaderSlot(node), [])
  const [viewFull, setViewFull] = useState(false)
  // Dialogs and side drawers portal here, outside .main (a size container). Created up front and attached
  // by the root's ref, so an overlay open on the first render already has its host before its effects run.
  const [overlayHost] = useState(() => {
    const el = document.createElement('div')
    el.className = 'vg-overlay-host'
    return el
  })
  const attachOverlayHost = useCallback((root: HTMLDivElement | null) => {
    if (root && overlayHost.parentNode !== root) root.appendChild(overlayHost)
  }, [overlayHost])
  const [wallMode, setWallMode] = useState(false)
  // the stored choice yields to a narrow window and to the open dock, without being rewritten
  const mobileNav = viewportWidth <= NAV_TOP_MAX
  const vertical = !mobileNav && !wallMode
  const navCollapsed = vertical && (navPrefs.collapsed || navPrefs.iconsOnly)
  useEffect(() => { setMobileNavOpen(false) }, [location.pathname, location.search, mobileNav])
  useEffect(() => { if (!mobileNavOpen) return; sidebarRef.current?.querySelector<HTMLButtonElement>('.law-sidebar-toggle')?.focus(); const close = (e:KeyboardEvent) => { if(e.key==='Escape'&&!e.defaultPrevented)closeMobileNav() }; window.addEventListener('keydown',close); return()=>window.removeEventListener('keydown',close) },[mobileNavOpen,closeMobileNav])

  useDesktopNotifications()
  const [needsYou, setNeedsYou] = useState(0)
  const [openCases, setOpenCases] = useState(0)

  const openChat = useCallback((prompt?: string, options?: { document?: SeedDocument; agent?: ChatAgent; conversationId?: string }) => {
    setChatOpen(true)
    const { document, agent, conversationId } = options ?? {}
    if (prompt || document || agent || conversationId) setChatSeed({ text: prompt ?? '', document, agent, conversationId })
  }, [])
  const closeChat = useCallback(() => {
    setChatOpen(false)
    setDockFull(false)
  }, [])
  // the open case: the drawer wins over the full page's ?case= param
  const pageCase = current === 'cases' && allowed ? new URLSearchParams(location.search).get('case') : null
  const openCaseId = drawerCase ?? pageCase
  // with a case open the text goes to its own composer, not the dock
  const askVigil = useCallback((text?: string, document?: SeedDocument) => {
    if (openCaseId && text) setCaseSeed({ text, document })
    else openChat(text, { document })
  }, [openCaseId, openChat])
  const clearCaseSeed = useCallback(() => setCaseSeed(null), [])
  // a run the command bar started: the dock opens on its case
  const followRun = useCallback((caseId: string, text: string) => {
    setChatOpen(true)
    setChatSeed({ text, caseId })
  }, [])

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const go = useCallback(
    (next: string, options?: ConsoleScreenGoOptions) => {
      const search = options?.search || ''
      // Compare the query too, not just the screen, so a move that only changes
      // the query is not swallowed.
      if (valid && next === current && search === location.search) return
      navigate({ pathname: `/${next}`, search }, { replace: options?.replace })
    },
    [valid, current, navigate, location.search],
  )
  const goSettings = useCallback(
    (section: SettingsSectionKey) => {
      navigate({ pathname: '/settings', search: `?section=${section}` })
    },
    [navigate],
  )

  // a change of screen clears full-bleed and wall mode during render, before the new screen mounts,
  // so the screen's own effect re-asserting them always lands after the reset (#2559)
  const [shownScreen, setShownScreen] = useState(current)
  if (shownScreen !== current) {
    setShownScreen(current)
    setViewFull(false)
    setWallMode(false)
  }

  useEffect(() => {
    let live = true
    const pollNeedsYou = () => {
      if (document.visibilityState === 'hidden') return
      approvalsApi
        .needsYou()
        .then((res) => {
          if (live) setNeedsYou(res.data.count)
        })
        .catch(() => {
          /* keep the previous count */
        })
      // the Cases badge counts open cases, the same rule as the Cases screen's "All open" chip
      casesApi
        .getSummary()
        .then((res) => {
          if (live) setOpenCases(res.data.total - (res.data.by_status.closed ?? 0))
        })
        .catch(() => {
          /* keep the previous count */
        })
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') pollNeedsYou()
    }
    pollNeedsYou()
    const id = setInterval(pollNeedsYou, 20_000)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      live = false
      clearInterval(id)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  // Retain health reads for existing authentication/version behavior, not decorative status chips.
  useEffect(() => {
    let live = true
    let inFlight = false
    const readHealth = async () => {
      if (!live || inFlight || document.visibilityState === 'hidden') return
      inFlight = true
      try {
        const { data } = await consoleApi.getHealth()
        if (live && data) setHealth(data as HealthRead)
      } catch { /* retain last known health */ }
      finally { inFlight = false }
    }
    void readHealth()
    const id = setInterval(readHealth, 30_000)
    document.addEventListener('visibilitychange', readHealth)
    return () => {
      live = false
      clearInterval(id)
      document.removeEventListener('visibilitychange', readHealth)
    }
  }, [])

  const [title, sub] = valid ? titles[current] : ['Page not found', 'This page doesn’t exist']
  const Screen = screens[current]
  const wrapperClass = [
    'soc-console',
    'lawvn-v55',
    scheme === 'light' ? 'vg-light' : 'vg-dark',
    chatOpen ? 'chat-active' : '',
    dock.dragging ? 'chat-resizing' : '',
    vertical ? 'vg-vertical' : '',
  ].filter(Boolean).join(' ')

  // these draw their own heading; Home's headline is its heading
  const ownsHeading = ['home', 'overview', 'triage', 'cases', 'workflows', 'settings', 'core-resources', 'core-intel', 'core-events', 'cap-agents'].includes(current)
  const showHeading = valid && allowed && !ownsHeading && !wallMode && !viewFull
  // full screen covers the page rather than squeezing it to nothing
  const mainClass = ['main', chatOpen && !dockFull ? 'chat-open' : ''].filter(Boolean).join(' ')
  const navWidth = vertical ? (navCollapsed ? NAV_W_COLLAPSED : viewportWidth <= 1180 ? NAV_W_COMPACT : NAV_W) : 0
  const dockMax = Math.max(DOCK_MIN, viewportWidth - navWidth - PAGE_MIN)
  const dockResizable = viewportWidth > 600 && !dockFull
  const effectiveChatWidth = dockResizable
    ? Math.min(dockMax, Math.max(DOCK_MIN, dock.width ?? DOCK_WIDTH))
    : viewportWidth
  const consoleStyle = { '--chat-w': `${effectiveChatWidth}px` } as CSSProperties
  const commandBoards = visibleNav.map((item) => {
    const key = item[2]
    return { key, label: item[1], icon: item[0], desc: titles[key]?.[1] ?? '' }
  })
  const commandOnHome = valid && allowed && current === 'home' && !wallMode && commandHost !== null
  const commandParent = commandOnHome ? commandHost : headerSlot
  useLayoutEffect(() => {
    if (commandParent && commandHolder.parentElement !== commandParent) commandParent.appendChild(commandHolder)
  }, [commandParent, commandHolder])
  const commandBar = (
    <CommandBar
      placement={commandOnHome ? 'hero' : 'header'}
      boards={commandBoards}
      onOpenChat={askVigil}
      openCaseId={openCaseId}
      onOpenCase={setDrawerCase}
      onRunStarted={followRun}
      onGo={(next, options) => {
        if (drawerCase) setDrawerCase(null)
        go(next, options)
      }}
      fill={fill}
    />
  )

  return (
    <div
      ref={attachOverlayHost}
      className={wrapperClass}
      data-theme={scheme}
      style={consoleStyle}
    >
      <OverlayHost.Provider value={overlayHost}>
      <ToastProvider>
      <div className="shell vg-shell">
        {!wallMode && <header className="vg-header">
          <div className="vg-brand">
            {mobileNav && <button ref={mobileToggle} type="button" className="law-nav-mobile-toggle" aria-label="Mở điều hướng" aria-expanded={mobileNavOpen} onClick={()=>mobileNavOpen?closeMobileNav():setMobileNavOpen(true)}><Icon name="menu" size={17}/></button>}
            {bypassed && <DevModeWarning />}
          </div>
          <div ref={onHeaderSlot} className="vg-header-center" />
          {createPortal(commandBar, commandHolder)}
          <div className="vg-header-end">
            <button type="button" className="vg-bell lv-guide-button" aria-label="Tìm hiểu về hệ thống" title="Tìm hiểu về hệ thống" onClick={()=>{void fetchPersona().then(session=>window.location.assign('/hieu-he-thong/?view=execution'+(session?'&role='+encodeURIComponent(session.role):'')+'#/flow-redecision/1')).catch(()=>window.location.assign('/hieu-he-thong/?view=execution#/flow-redecision/1'))}}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-2.9 2.2-2.9 4"/><path d="M12 17h.01"/></svg>
              <span className="lv-guide-tooltip" role="tooltip">Tìm hiểu về hệ thống</span>
            </button>
            <RuleHealthBell go={go} />
            <UserMenu
              authBypassed={bypassed}
              version={health?.version ?? ''}
            />
          </div>
        </header>}
        {!wallMode && mobileNav && mobileNavOpen && <button type="button" className="law-nav-scrim" aria-label="Đóng điều hướng" tabIndex={-1} onClick={closeMobileNav}/>}
        {!wallMode && <nav ref={sidebarRef} className={["vg-nav vertical law-tree-sidebar",navCollapsed?"collapsed":"",mobileNavOpen?"mobile-open":""].filter(Boolean).join(" ")} aria-label="Điều hướng chính" onKeyDown={e=>{
          if(!mobileNavOpen||e.key!=='Tab')return
          const items=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),[tabindex="0"]')).filter(x=>x.getClientRects().length>0)
          const first=items[0],last=items[items.length-1]
          if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
          else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
        }}>
          <div className="law-sidebar-head">
            <div className="law-sidebar-brand" aria-label="LAWVN — Trợ lý pháp luật">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18M5 7h14M4 20h16M7 7 3 15h8L7 7Zm10 0-4 8h8l-4-8Z"/></svg>
              {!navCollapsed&&<span>Trợ lý pháp luật</span>}
            </div>
            <button type="button" className="law-sidebar-toggle" aria-label={mobileNav?'Đóng điều hướng':navCollapsed?'Mở rộng điều hướng':'Thu gọn điều hướng'} title={mobileNav?'Đóng điều hướng':navCollapsed?'Mở rộng điều hướng':'Thu gọn điều hướng'} onClick={()=>mobileNav?closeMobileNav():writeNavPrefs(userId,{collapsed:!navCollapsed,iconsOnly:false})}>
              {mobileNav?<Icon name="close" size={19}/>:<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M10 4.5v15"/></svg>}
            </button>
          </div>
          <div className="vg-nav-list"><NavigationTree key={userId??"local-demo"} items={visibleNav} current={current} search={location.search} valid={valid&&allowed} userId={userId} collapsed={navCollapsed} needsYou={needsYou} openCases={openCases} onExpand={()=>writeNavPrefs(userId,{collapsed:false,iconsOnly:false})} onGo={(key,options)=>{setMobileNavOpen(false);go(key,options)}}/>
          </div>
          <DemoPersonaControl collapsed={navCollapsed}/>
        </nav>}

        {/* main */}
        <div className={mainClass}>
          <main className="view" style={{ overflowY: viewFull ? 'hidden' : 'auto' }}>
            <div className="screen" style={viewFull ? { height: '100%' } : undefined}>
              {showHeading && (
                <div className="vg-page-head">
                  <PageHead title={title} description={sub} level="h1" />
                </div>
              )}
              {valid && allowed && !wallMode && !viewFull && <RelatedViews route={current}/>}
              <ErrorBoundary resetKey={valid ? current : 'notfound'}>
                {!valid ? (
                  resolvingExtension ? (
                    <div className="extension-host-status">
                      <Icon name="refresh" size={22} />
                      <p>Đang tải…</p>
                    </div>
                  ) : (
                    <NotFoundScreen path={screen} homeLabel={landingLabel} onHome={() => go(landing)} />
                  )
                ) : !allowed ? (
                  <div className="access-denied">
                    <Icon name="lock" size={26} />
                    <h2>Access denied</h2>
                    <p>You don’t have permission to view this page{currentPerm ? ` (requires ${currentPerm})` : ''}.</p>
                    <button className="btn primary" onClick={() => go(landing)}>Back to {landingLabel}</button>
                  </div>
                ) : (
                  <Screen openChat={openChat} go={go} goSettings={goSettings} openCase={setDrawerCase} setViewFull={setViewFull} viewFull={viewFull} setWallMode={setWallMode} caseSeed={drawerCase ? null : caseSeed} onCaseSeedConsumed={clearCaseSeed} fillCommand={wallMode ? undefined : fillCommand} onCommandHost={onCommandHost} chatOpen={chatOpen} />
                )}
              </ErrorBoundary>
            </div>
          </main>
        </div>

        {/* Vigil chat dock */}
        <Chat
          open={chatOpen}
          onClose={closeChat}
          seed={chatSeed}
          pageKey={current}
          pageTitle={title}
          onSeedConsumed={() => setChatSeed(null)}
          // at 600px and under the dock already fills the screen: nothing to widen or expand
          size={viewportWidth > 600 ? {
            width: effectiveChatWidth,
            min: DOCK_MIN,
            max: dockMax,
            resizable: dockResizable,
            full: dockFull,
            onFull: setDockFull,
            preview: dock.preview,
            commit: dock.commit,
          } : undefined}
        />
        {drawerCase && (
          <CaseDrawer
            caseId={drawerCase}
            onClose={() => setDrawerCase(null)}
            pageKey={current}
            seed={caseSeed}
            onSeedConsumed={clearCaseSeed}
          />
        )}
      </div>

      <SignInWatch />
      <ConfirmItHost />
      </ToastProvider>
      </OverlayHost.Provider>
    </div>
  )
}
