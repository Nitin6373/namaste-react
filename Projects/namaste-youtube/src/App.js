import logo from './logo.svg';
import './App.css';
import Body from './components/Body';
import Header from './components/Header';
import { Provider } from 'react-redux';
import appStore from "./utils/appStore"
import { WatchPage } from './routes/watch/WatchPage';
import { RouterProvider } from 'react-router-dom';
import MainCont from "./components/MainCont";
import { createBrowserRouter } from "react-router-dom";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <MainCont />
      },
      {
        path: "/watch",
        element: <WatchPage />
      }
    ]
  }
])

function App() {
  return (
    <Provider store={appStore}>
      <div className="App">
        <Header />
        <RouterProvider router={appRouter} />
      </div>
    </Provider>
  );
}

export default App;
