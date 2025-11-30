import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Tabs } from "antd"
import { CarOutlined } from "@ant-design/icons";

export default function Layout() {
    const navigate = useNavigate()
    const location = useLocation()

    const items = [
        {
            label: 'Главная',
            key: "/",
        },
        {
            label: 'Данные',
            key: "/data",
        },
        {
            label: 'О приложении',
            key: "/about",
        },
    ]

    const selectedKey = [...items]
        .sort((a, b) => b.key.length - a.key.length)
        .find(item =>
            location.pathname.startsWith(item.key)
        )?.key || '';

    return (
        <div className="app">
            <header style={{ padding: "0 10px", display: "flex" }}>
                <div className="app-logo-section" style={{ color: "#4096ff", display: "flex", alignItems: "center", gap: "5px" }}>
                    <CarOutlined style={{ fontSize: "24px" }} />
                    <div className="app-title" style={{ fontSize: "24px" }}>Автобаза</div>
                </div>
                <nav>
                    <Tabs
                        activeKey={selectedKey}
                        onChange={(key) => navigate(key)}
                        items={items}
                        tabBarStyle={{ margin: 0, padding: "0 20px"}}
                        size="large"
                    />
                </nav>
            </header>
            <main style={{ paddingTop: "10px" }}>
                <Outlet />
            </main>

        </div>
    )
}