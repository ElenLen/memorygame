import React from 'react';
import './Card.css';

class Card extends React.Component {
    // делаем закрытую карточку
    // constructor() {
    //     super();
    //     this.state = {isOpened: false}; //по умолчанию карточка закрыта
    // }

    // обработчик клика по карточке
    cardClickHandler(item) {
        // меняем состояние, чтобы переворачивалась
        // this.setState({isOpened: !this.props.isOpened});
        // вызов родит компонента
        this.props.onChoice(item);
    }

    render() {
        return (
            <div className={'card ' + (this.props.isShowed ? 'opened' : 'closed')}
                 onClick={this.cardClickHandler.bind(this, this.props.item)}>
                {/*открытая карточка*/}
                <div className="card-inner card-front">
                    <img src={'/images/' + this.props.item.image} alt={this.props.item.name}/>
                </div>
                {/*закрытая карточка*/}
                <div className="card-inner card-back">
                    <img src={'/images/question.svg'} alt='question mark'/>
                </div>
            </div>
        )
    }
}

export default Card;