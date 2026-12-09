import { useState } from 'react';
import type { ViewState } from './types/state';
import { Layout } from "./components/Layout";
import { UserList } from './components/UserList';
import './App.css'

function App() {
  const [view, setView] = useState<ViewState>({ name: 'users' });

  return (
    <Layout onNavigate={setView}>
      {view.name === 'users' && <UserList onNavigate={setView} />}
    </Layout>
  );
}

export default App
