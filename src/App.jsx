import { Routes, Route, Navigate } from 'react-router-dom'
import Portfolio from './Portfolio'
import Login from './admin/Login'
import Layout from './admin/Layout'
import Overview from './admin/Overview'
import ProfileEditor from './admin/ProfileEditor'
import Messages from './admin/Messages'
import ResourceManager from './admin/ResourceManager'
import { resources } from './admin/config'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<Layout />}>
        <Route index element={<Overview />} />
        <Route path="profile" element={<ProfileEditor />} />
        {Object.keys(resources).map((k) => <Route key={k} path={k} element={<ResourceManager resource={k} />} />)}
        <Route path="messages" element={<Messages />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
