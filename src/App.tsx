import { FeedProvider } from './store/feedContext';
import { FeedScreen } from './components/feed/FeedScreen';

function App() {
  return (
    <FeedProvider>
      <FeedScreen />
    </FeedProvider>
  );
}

export default App;
