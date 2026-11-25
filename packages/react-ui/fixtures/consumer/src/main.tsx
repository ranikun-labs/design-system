import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ranikun-labs/react-ui';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './app.css';

function App() {
  return (
    <main className="bg-page p-5">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>예시 카드</CardTitle>
          <CardDescription>패키지에서 가져온 Card입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Card inset>중첩은 inset만 허용합니다.</Card>
        </CardContent>
      </Card>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
