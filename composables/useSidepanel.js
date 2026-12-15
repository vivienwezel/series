export const useSidepanel = () => {
    const isOpen = useState('sidepanel-open', () => true);
    return {isOpen};
};