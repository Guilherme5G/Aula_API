import './index.css';
import DataFetcher from './components/DataFetcher';

function App() {
  return (
    <div className="App">
      <h1 className="text-4x1 fonr-extrabold text-center py-8 bg-blue-600 text-white shaddow-lg">
         Aula: Requisicoes HTTP em React
      </h1>
      <DataFetcher/>
    </div>
  )
}

export default App;