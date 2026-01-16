import './App.css';
import config from "./config";
import React from "react";
import Card from "./components/Card";
import Popup from "reactjs-popup";

class App extends React.Component {
    // для размещения карточек, как только компонент будет создан
    constructor() {
        super();
        this.state = {cards: [], clicks: 0, isPopupOpened: false};
    }

    componentDidMount() {
        this.startGame();
    }

    // функция начала игры, после завершения игры при закрытии попапа игра запускается заново
    startGame() {
        this.setState({
            cards: this.prepareCards(), clicks: 0, isPopupOpened: false
        })
    }

    // берем массив карточек, который будем перемешивать
    prepareCards() {
        // переменная для уникального id
        let id = 1;

        // получаем массив, который повторяется 2 раза
        return [...config.cards, ...config.cards]
            .sort(() => Math.random() - 0.5) //перемешиваем
            .map(item => ({...item, id: id++, isOpened: false, isCompleted: false})); // добавление и изменение имеющегося
    }

    // для получения itema на который нажали
    choiceCardHandler(openedItem) {
        // проверка что открыто не более 2х карточек или уже найдена пара
        if (openedItem.isCompleted || this.state.cards.filter(item => item.isOpened).length >= 2) {
            return;
        }

        // меняем флаг у нажатого
        this.setState({
            cards: this.state.cards.map(item => {
                return item.id === openedItem.id ? {...item, isOpened: true} : item;
            })
        }, () => {
            //     выводим карточки которые есть
            this.processChoosingCards();
        });

        // при нажатии увеличиваем клик на 1
        this.setState({
            clicks: this.state.clicks + 1
        });

    }

    // отбработка выбранных карточек
    processChoosingCards() {
        //     проверяем открытые карточки, если name одинаковый, то совпадают
        const openedCards = this.state.cards.filter(item => item.isOpened);
        if (openedCards.length === 2) {
            if (openedCards[0].name === openedCards[1].name) {
                //     если одинаковые, то не закрываем
                this.setState({
                    cards: this.state.cards.map(item => {
                        // для открырх проставляем флаг, что пара найдена
                        if (item.id === openedCards[0].id || item.id === openedCards[1].id) {
                            item.isCompleted = true;
                        }
                        item.isOpened = false;
                        return item;
                    })
                }, () => {
                    //     завершаем игру, если все найдено открыто
                    this.checkForAllCompleted();
                })
            } else {
                //     если не совпали, закрываем
                setTimeout(() => {
                    this.setState({
                        cards: this.state.cards.map(item => {
                            item.isOpened = false;
                            return item;
                        })
                    })
                }, 1000);
            }
        }
    }

    checkForAllCompleted() {
        if (this.state.cards.every(item => item.isCompleted)) {
            // после завершения выводим попап
            this.setState({
                // открываем попап
                isPopupOpened: true
            });
        }
    }

    // popup
    closePopup() {
        //     меняем ф-цию и передаем новое значение
        this.setState({
            // закрываем попап
            isPopupOpened: false
        });
        //      после закрытия запускаем игру заново
        this.startGame();
    }

    render() {
        return (
            <div className="App">
                <header className="header">Memory game</header>
                <div className="game">
                    <div className="score">
                        Нажатий: {this.state.clicks}
                    </div>
                    <div className="cards">
                        {
                            this.state.cards.map(item => (
                                // из компонента Card
                                // чтобы прокинуть в дочерний, добавляем пропс, в bind передаем текущий контекст
                                <Card item={item} key={item.id} isShowed={item.isOpened || item.isCompleted}
                                      onChoice={this.choiceCardHandler.bind(this)}/>
                            ))
                        }
                    </div>
                </div>
                <Popup open={this.state.isPopupOpened} closeOnDocumentClick onClose={this.closePopup.bind(this)}>
                    <div className="modal">
                        <span className="close" onClick={this.closePopup.bind(this)}>
                            &times;
                        </span>
                        Игра завершена! Ваш результат: {this.state.clicks} кликов!
                    </div>
                </Popup>
            </div>
        );
    }
}

export default App;
