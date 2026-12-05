import { useState } from 'react';
import './App.css';

const LINK_URL = 'https://www.0512.com.ua/';
const IMG_URL = 'https://upload.wikimedia.org/wikipedia/commons/a/a9/%D0%92%D0%B8%D0%B4_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D1%83_%D0%BD%D0%B0_%D0%9D%D0%B8%D0%BA%D0%BE%D0%BB%D0%B0%D0%B5%D0%B2.jpg?utm_source=uk.wikipedia.org&utm_campaign=imageinfo&utm_content=original?download';
const START_WIDTH = 800;

function toggleColors(element, one, two) {
	const useOne = element.dataset.state !== 'one'
	const pair = useOne ? one : two;

	element.style.backgroundColor = pair.bg;
	element.style.color = pair.color;
	element.dataset.state = useOne ? 'one' : 'two';
}

export default function App() {
	const [visible, setVisible] = useState(true);
	const [width, setWidth] = useState(START_WIDTH);

	function handleFour() {
		toggleColors(
			document.getElementById('four'),
			{ bg: 'crimson', color: 'white' },
			{ bg: 'gold', color: 'black' }
		);
	}

	function handleFive() {
		toggleColors(
			document.querySelector('#root > :nth-child(5)'),
			{ bg: 'slateblue', color: 'white' },
			{ bg: 'lemonchiffon', color: 'darkgreen' }
		);
	}

	function add() { setVisible(true); setWidth(START_WIDTH); }
	function grow() { setWidth((w) => Math.round(w * 1.2)); }
	function shrink() { setWidth((w) => (w > 50 ? Math.round(w / 1.2) : w)); }
	function remove() { setVisible(false); }

	return (
		<>
			<h2>Оситенко Мирослава Валеріївна</h2>
			<p>Дата народження: 16 листопада 2006 року; Місце народження: м. Миколаїв, Миколаївська обл., Україна</p>
			<p>Освіта: Миколаївський Муніципальний Колегіум імені В. Д. Чайки; НТУУ "КПІ" імені Ігоря Сікорського</p>
			<p id="four" onClick={handleFour}>Хоббі:</p>
			<ul onClick={handleFive}>
				<li>Вишивання хрестиком</li>
				<li>Бісероплетіння</li>
				<li>Комп'ютерні ігри</li>
			</ul>
			<p>Улюблені фільми:</p>
			<ol>
				<li>Книга життя, 2014</li>
				<li>Оппенгеймер, 2023</li>
				<li>Вбивці квіткової повні, 2023</li>
				<li>ВОЛЛ-І, 2008</li>
			</ol>
			<p>Миколаїв — місто-герой України, обласний центр Миколаївської області та адміністративний центр Миколаївського району. Посідає 9-те місце за кількістю мешканців серед міст України з населенням орієнтовно 430 тисяч осіб. Місто Миколаїв розташоване у Північному Причорномор'ї (західна частина Понтійського степу), в гирлі річки Інгул, де вона впадає у Південний Буг, за 65 км від Чорного моря. Місто постало навколо місцевого адміралтейства у гирлі річки Інгул, яка при впадінні в Буг (Бог) в'ється і вигинається, створюючи багато «колін» (півостровів). У цьому ж місці при злитті з Інгулом Буг теж в'ється й розширюється, переходячи в естуарій або лиман (Бузький лиман), який своєю чергою поєднуючись з Дніпром нижче за течією переходить в Дніпровсько-Бузький лиман. Саме після впадіння Інгулу Буг виконує великий вигін нижче за своєю течією, перетворюючи територію лівого берега на умовний півострів, на якому і розташований сучасний Миколаїв.</p>
			
			<div id="pic">
				{visible && (
					<a href={LINK_URL} target="_blank" rel="noreferrer">
						<img src={IMG_URL} alt="Миколаїв з висоти 10 км" width={width} />
					</a>
				)}
			</div>

			<div id="controls">
				<button onClick={add}>Додати</button>
				<button onClick={grow}>Збільшити</button>
				<button onClick={shrink}>Зменшити</button>
				<button onClick={remove}>Видалити</button>
			</div>
		</>
	);
}

