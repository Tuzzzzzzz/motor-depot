import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout';
import DataLayout from './components/DataLayout';
import CarsPage from './pages/CarsPage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DataDefaultPage from './pages/DataDefultPage';
import DriversPage from './pages/DriversPage';
import DriverDetailPage from './pages/DriverDetailPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import DriverInfo from './components/drivers/DriverInfo';
import DriverOrders from './components/drivers/driver-orders/DriverOrders';
import CarDetailPage from './pages/CarDetailPage';
import CarInfo from './components/cars/CarInfo';
import CarOrders from './components/cars/car-orders/CarOrders';
import ConsumersPage from './pages/ConsumersPage';
import ConsumerDetailPage from './pages/ConsumerDetailPage';
import ConsumerInfo from './components/consumers/ConsumerInfo';
import ConsumerOrders from './components/consumers/consumer-orders/ConsumerOrders'
import MechanicsPage from './pages/MechanicsPage';
import MechanicsDetailPage from './pages/MechanicDetailPage';
import MechanicInfo from './components/mechanics/MechanicInfo';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import CarDriverPairsPage from './pages/CarDriverPairsPage';
import TechnicalServicesPage from './pages/TechnicalServicesPage';
import TechnicalServiceDetailPage from './pages/TechnicalServiceDetailPage';
import TechnicalServicesOfMechanic from './components/mechanics/TechnicalServicesOfMechanic';
import TechnicalServicesOfCar from './components/cars/TechnicalServicesOfCar';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 минут
      retry: false,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />

            <Route path="about" element={<AboutPage />} />

            <Route path="data" element={<DataLayout />}>
              <Route index element={<DataDefaultPage />} />

              <Route path="cars">
                <Route index element={<CarsPage />} />
                <Route path=":id" element={<CarDetailPage />}>
                  <Route index element={<CarInfo />} />
                  <Route path="orders" element={<CarOrders />} />
                  <Route path="technical-services" element={<TechnicalServicesOfCar />} />
                </Route>
              </Route>

              <Route path="drivers">
                <Route index element={<DriversPage />} />
                <Route path=":id" element={<DriverDetailPage />}>
                  <Route index element={<DriverInfo />} />
                  <Route path="orders" element={<DriverOrders />} />
                </Route>
              </Route>

              <Route path="consumers">
                <Route index element={<ConsumersPage />} />
                <Route path=":id" element={<ConsumerDetailPage />}>
                  <Route index element={<ConsumerInfo />} />
                  <Route path="orders" element={<ConsumerOrders />} />
                </Route>
              </Route>

              <Route path="mechanics">
                <Route index element={<MechanicsPage />} />
                <Route path=":id" element={<MechanicsDetailPage />}>
                  <Route index element={<MechanicInfo />} />
                  <Route path="technical-services" element={<TechnicalServicesOfMechanic />} />
                </Route>
              </Route>

              <Route path="orders">
                <Route index element={<OrdersPage />} />
                <Route path=":id" element={<OrderDetailPage />} />
              </Route>

              <Route path="car-driver-pairs" element={<CarDriverPairsPage />} />

              <Route path="technical-services">
                <Route index element={<TechnicalServicesPage />} />
                <Route path=":id" element={<TechnicalServiceDetailPage />} />
              </Route>

            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  );
}