export const initialState = {
  global: {
    copies: 1,
    sides: 'single', // 'single' or 'double'
  },
  files: [
    { id: 'file-a', name: 'File A', originalPages: 1, overrides: { copies: null, sides: null } },
    { id: 'file-b', name: 'File B', originalPages: 3, overrides: { copies: null, sides: null } },
    { id: 'file-c', name: 'File C', originalPages: 1, overrides: { copies: null, sides: null } },
  ],
}

export default function printReducer(state, action) {
  switch (action.type) {
    case 'SET_GLOBAL_PROP': {
      const { prop, value } = action.payload
      return { ...state, global: { ...state.global, [prop]: value } }
    }

    case 'SET_FILE_OVERRIDE': {
      const { fileId, prop, value } = action.payload
      return {
        ...state,
        files: state.files.map((f) => (f.id === fileId ? { ...f, overrides: { ...f.overrides, [prop]: value } } : f)),
      }
    }

    case 'RESET_FILE_OVERRIDE': {
      const { fileId, prop } = action.payload
      return {
        ...state,
        files: state.files.map((f) => (f.id === fileId ? { ...f, overrides: { ...f.overrides, [prop]: null } } : f)),
      }
    }

    default:
      return state
  }
}
