import { useState } from 'react';
import './App.css';
import { Content, Header, Timeline } from './Components';
import { items } from './Constants';
import type { TimelineItem } from './Types';

function App() {
    const [activeItem, setActiveItem] = useState<TimelineItem | undefined | null>(null);
    return (
        <>
            <div style={{ height: '83vh' }}>
                <Header />
                <Timeline items={items} onActiveItemChange={setActiveItem} />
                <Content activeItem={activeItem} />
            </div>
        </>
    );
}

export default App;
