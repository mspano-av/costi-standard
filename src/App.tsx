import './App.css';
import SidebarComponent from './components/sidebar';
import Tabs from './components/tabs';

function App() {
  return (
    <div className="App">
      <div>SIDEBAR</div>
      <SidebarComponent />
      <div>TABS</div>
      <Tabs />
    </div>
  );
}

export default App;
