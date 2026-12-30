import { Component } from 'react'
import { BrowserRouter } from 'react-router-dom'
import '~/App.css'
import { Provider } from '~/context/Provider'
import { MercadoLiteRoutes } from '~/routes'

class App extends Component {
  render() {
    return (
      <Provider>
        <BrowserRouter>
          <div className="App" data-testid="app">
            <MercadoLiteRoutes />
          </div>
        </BrowserRouter>
      </Provider>
    )
  }
}

export default App