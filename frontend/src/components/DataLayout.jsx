import { Layout, Menu } from 'antd';
import { Content } from 'antd/es/layout/layout';
import { useLocation, Outlet, useNavigate } from 'react-router-dom';
import Sider from 'antd/es/layout/Sider';

export default function DataLayout() {
    const location = useLocation();
    const navigate = useNavigate();

    const items = [
        {
            key: '/data',
            label: 'Обзор',
        },
        {
            key: '/data/cars',
            label: 'Автомобили',
        },
        {
            key: '/data/drivers',
            label: 'Водители',
        },
        {
            key: '/data/consumers',
            label: 'Заказчики',
        },
        {
            key: '/data/mechanics',
            label: 'Механики'
        },
        {
            key: '/data/orders',
            label: 'Заказы'
        },
        {
            key: '/data/technical-services',
            label: 'Техобслуживания'
        },
        {
            key: '/data/car-driver-pairs',
            label: 'Автомобили и водители'
        },
    ];

    const selectedKey = [...items]
        .sort((a, b) => b.key.length - a.key.length)
        .find(item =>
            location.pathname.startsWith(item.key)
        )?.key || '';

    return (
        <Layout
            style={{ minHeight: '100vh' }}
        >
            <Sider theme='light'>
                <Menu
                    selectedKeys={[selectedKey]}
                    items={items}
                    onClick={({ key }) => navigate(key)}
                />
            </Sider>

            <Layout>
                <Content style={{ padding: 10 }}>
                    <Outlet />
                </Content>
            </Layout>

        </Layout>
    );
}