/**
 * The skills-mcp-manager settings section: a first-class settings page (a
 * `settings.section` entry, a sibling of the Plugins page) that renders the
 * skills/MCP management UI directly. The plugin does NOT read its own settings
 * namespace (third-party namespaces are not exposed to the browser settings
 * surface), so there is no master-switch here; the manager is always shown.
 */

import { useState } from 'react'
import type { PropsLocale, PropsRenderFactories, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { WorkspaceSnapshot } from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { DirectoryFlowOwnerProps } from '@deepseek-ai/dsh-client-ui-workspace/client'

// rc.3's picker client entry does not re-export the Factory declaration.
declare module '@deepseek-ai/dsh-client-ui-slots/client' {
  interface SlotFactoryMap {
    'directory.browser': { scope: 'root'; props: DirectoryFlowOwnerProps }
  }
}
import { SkillsMcpManager } from './manager.tsx'
import css from './settings-card.module.css'

/** Props the renderer binds for the section. */
export type SkillsMcpSectionProps =
  PropsRuntime<'settings.section'>
  & PropsLocale<'skills-mcp-manager'>
  & PropsRenderFactories

/**
 * Render the settings section content.
 * @param props - locale copy and renderer hooks.
 * @returns the section page.
 */
export function SkillsMcpSection(props: SkillsMcpSectionProps) {
  const { t } = props

  const workspaces = props.useWorkspaces((state: WorkspaceSnapshot) => state.items)
  const [workspaceId, setWorkspaceId] = useState('')
  const workspace = workspaces.find((row) => row.workspaceId === workspaceId) ?? workspaces[0]

  return (
    <div className={css.sectionPage}>
      <h2 className={css.pageHeading}>{t('title')}</h2>
      <p className={css.pageIntro}>{t('description')}</p>
      {workspaces.length > 1 && (
        <label>
          {t('workspace')}{' '}
          <select value={workspace?.workspaceId ?? ''} onChange={(event) => setWorkspaceId(event.target.value)}>
            {workspaces.map((row) => <option key={row.workspaceId} value={row.workspaceId}>{row.title}</option>)}
          </select>
        </label>
      )}
      <SkillsMcpManager
        cwd={workspace?.path ?? ''}
        enabled={true}
        renderDirectoryPicker={(flow) => props.renderFactorySlot('directory.browser', flow, { fallback: null })}
      />
    </div>
  )
}
