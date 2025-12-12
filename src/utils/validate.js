export const validate = (name, value) => {
    const errors = {};
    const namePattern = /^[A-Za-zА-Яа-яЁёІіЇїЄєҐґ\s'-]+$/;

    switch (name) {
        case "title":
            if (!value.trim()) errors.title = "Ім'я обов'язкове";
            else if (!namePattern.test(value))
                errors.title = "Не використовувати цифри!";
            break;

        case "description":
            if (!value.trim()) errors.description = "Опис обов'язковий!";
            break;

        case "price":
            if (value < 1 ) errors.price = "Вкажіть коректну ціну!";
            break;

        case "category":
            if (value === "")
                errors.category = "Категорія обов'язкова!";
            break;

        default:
            break;
    }

    return errors;
};