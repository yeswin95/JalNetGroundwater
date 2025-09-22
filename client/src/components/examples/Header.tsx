import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header
      userName="Dr. Sarah Johnson"
      userRole="researcher"
      alertCount={5}
      onProfileClick={() => console.log('Profile clicked')}
      onSettingsClick={() => console.log('Settings clicked')}
      onLogout={() => console.log('Logout clicked')}
    />
  );
}