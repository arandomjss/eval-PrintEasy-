import React, { useState } from 'react'
import { usePrint } from '../context/PrintProvider'

function SidesSelect({ value, onChange }) {
  return (
    <div style={{ marginTop: 8 }}>
      <label style={{ marginRight: 12 }}>
        <input
          type="radio"
          name="sides"
          value="single"
          checked={value === 'single'}
          onChange={() => onChange('single')}
        />
        <span style={{ marginLeft: 6 }}>Single</span>
      </label>
      <label>
        <input
          type="radio"
          name="sides"
          value="double"
          checked={value === 'double'}
          onChange={() => onChange('double')}
        />
        <span style={{ marginLeft: 6 }}>Double</span>
      </label>
    </div>
  )
}

export default function Home() {
  const { state, dispatch, filesWithEffective } = usePrint()
  const [tab, setTab] = useState('all')
  const [selectedFileId, setSelectedFileId] = useState(state.files[0].id)

  const handleGlobalCopiesChange = (v) => {
    const copies = Math.max(1, Number(v) || 1)
    dispatch({ type: 'SET_GLOBAL_PROP', payload: { prop: 'copies', value: copies } })
  }
  const handleGlobalSidesChange = (v) => {
    dispatch({ type: 'SET_GLOBAL_PROP', payload: { prop: 'sides', value: v } })
  }

  const handleFileCopiesChange = (fileId, v) => {
    const copies = Math.max(1, Number(v) || 1)
    dispatch({ type: 'SET_FILE_OVERRIDE', payload: { fileId, prop: 'copies', value: copies } })
  }

  const handleFileSidesChange = (fileId, v) => {
    dispatch({ type: 'SET_FILE_OVERRIDE', payload: { fileId, prop: 'sides', value: v } })
  }

  const getFileById = (id) => filesWithEffective.find((f) => f.id === id)

  const selectedFile = getFileById(selectedFileId)
  const compactList = filesWithEffective.length <= 3

  return (
    <div className="app-root">
      <header>
        <h1>PrintEasy Config</h1>
      </header>

      

      <div className="content">
        <aside className={`file-list ${compactList ? 'compact' : ''}`}>
          <h3>Files</h3>
          <ul>
            {filesWithEffective.map((f) => (
              <li
                key={f.id}
                onClick={() => setSelectedFileId(f.id)}
                className={selectedFileId === f.id ? 'selected' : ''}
              >
                <div className="file-row">
                  <div>
                    <strong>{f.name}</strong>
                    <div className="muted">{f.originalPages} page{f.originalPages > 1 ? 's' : ''}</div>
                  </div>

                  <div className="file-meta">
                    <div>Copies: {f.effectiveCopies}</div>
                    <div>Sides: {f.effectiveSides}</div>
                  </div>
                </div>
                {f.validation && <div className="warning">{f.validation.message}</div>}
              </li>
            ))}
          </ul>
        </aside>

        <main className="panel">
          <div className="panel-hint">
            Changing print settings for {tab === 'files' ? '1 selected file' : 'all files'}
          </div>
          <div className="tabs">
            <button className={tab === 'all' ? 'active' : ''} onClick={() => setTab('all')}>
              All
            </button>
            <button className={tab === 'files' ? 'active' : ''} onClick={() => setTab('files')}>
              Files
            </button>
          </div>
          <h3 className="panel-title">
            {tab === 'all' ? 'Global Configuration' : `File: ${selectedFile?.name || ''}`}
          </h3>

          {tab === 'all' ? (
            <div className="control-group">
              <label>
                Copies
                <input
                  type="number"
                  min="1"
                  value={state.global.copies}
                  onChange={(e) => handleGlobalCopiesChange(e.target.value)}
                />
              </label>

              <label style={{ display: 'block', marginTop: 12 }}>
                Sides
                <SidesSelect value={state.global.sides} onChange={handleGlobalSidesChange} />
              </label>
            </div>
          ) : (
            <div className="control-group">
              <label>
                Copies
                <input
                  type="number"
                  min="1"
                  value={
                    selectedFile && selectedFile.overrides && selectedFile.overrides.copies !== null
                      ? selectedFile.overrides.copies
                      : ''
                  }
                  placeholder={String(state.global.copies)}
                  onChange={(e) => handleFileCopiesChange(selectedFileId, e.target.value)}
                />
                <button
                  className="link-btn"
                  onClick={() => dispatch({ type: 'RESET_FILE_OVERRIDE', payload: { fileId: selectedFileId, prop: 'copies' } })}
                >
                  Use Global
                </button>
              </label>

              <label style={{ display: 'block', marginTop: 12 }}>
                Sides
                <SidesSelect
                  value={
                    selectedFile && selectedFile.overrides && selectedFile.overrides.sides !== null
                      ? selectedFile.overrides.sides
                      : state.global.sides
                  }
                  onChange={(v) => handleFileSidesChange(selectedFileId, v)}
                />
                <button
                  className="link-btn"
                  onClick={() => dispatch({ type: 'RESET_FILE_OVERRIDE', payload: { fileId: selectedFileId, prop: 'sides' } })}
                >
                  Use Global
                </button>
              </label>

              {selectedFile && selectedFile.validation && (
                <div className="warning" style={{ marginTop: 12 }}>
                  {selectedFile.validation.message}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <footer style={{ marginTop: 24, fontSize: 12, color: '#666' }}>
        
      </footer>
    </div>
  )
}
