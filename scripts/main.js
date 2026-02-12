import Header from './Header.js';
import TabsCollection from './Tabs.js';
import defineScrollBarWidthCSSVar from './utils/defineScrollBarWidthCSSVar.js';
import VideoPlayerCollection from './VideoPlayer.js';
import ExpandableContentCollection from './ExpandableContent.js';
import InputMaskCollection from './InputMask.js';
import SelectCollection from './Select.js';

new Header();

new TabsCollection();
defineScrollBarWidthCSSVar();

new VideoPlayerCollection();
new ExpandableContentCollection();
new InputMaskCollection();
new SelectCollection();
