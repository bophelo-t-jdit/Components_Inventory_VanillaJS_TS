import '../styles/home.css';
import { Text } from './Components/Texts/Text.ts';
import { Important } from './Components/Texts/Important.ts';
import { Emphasized } from './Components/Texts/Emphasized.ts';
import { Bold } from './Components/Texts/Bold.ts';
import { Italic } from './Components/Texts/Italic.ts';
import { Highlighted } from './Components/Texts/Highlighted.ts';

customElements.define('string-text', Text);
customElements.define('im-text', Important);
customElements.define('emphasize-text', Emphasized);
customElements.define('bold-text', Bold);
customElements.define('italic-text', Italic);
customElements.define('highlighted-text', Highlighted);