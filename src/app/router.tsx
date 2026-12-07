import { HashRouter, Route, Routes } from 'react-router-dom'
import { PageShell } from '../components/layout/PageShell'
import { AboutPage } from '../pages/AboutPage'
import { CollectionPage } from '../pages/CollectionPage'
import { ComparePage } from '../pages/ComparePage'
import { HomePage } from '../pages/HomePage'
import { JournalEntryPage } from '../pages/JournalEntryPage'
import { JournalPage } from '../pages/JournalPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SpecimenPage } from '../pages/SpecimenPage'
import { WindowPage } from '../pages/WindowPage'

export function AppRouter() {
  return (
    <HashRouter>
      <PageShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/collection/:slug" element={<SpecimenPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<JournalEntryPage />} />
          <Route path="/window" element={<WindowPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageShell>
    </HashRouter>
  )
}
