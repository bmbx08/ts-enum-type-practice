// Female Male
const enum Gender {
    FEMALE = "Female",
    MALE = "Male",
}

let gender:Gender = Gender.FEMALE;
// let gender:Gender = "Female"
// gender = "alien"
// gender = "noona"

const enum SearchType { //각 속성은 값을 꼭 부여해야 한다(아니면 index 숫자 값이 부여됨)
    Date="Date", //0
    KEYWORD="Keyword", //1
    ORDER="Order", //2
}

console.log("hey",SearchType.ORDER);

//enum은 원래 javascript에서 사용하는 문법이 아니다. enum은 자바스크립트에서 해석할 때 트리쉐이킹이 안된다
//Tree Shaking: 사용하지 않는 변수, 함수 등을 번들링 과정 중 코드에서 없애 성능을 상향시키는 행위.

//enum으로 선언을 하면 자바스크립트로 컴파일 될 때, 객체로 변환된다.
//하지만 const enum으로 선언한다면 컴파일 과정에서 상수로 인식되어, 객체가 생성되지 않아 코딩이 가벼워진다.(대신 객체가 남지 않아 디버깅이 어려워진다)
//const enum으로 선언하면 코딩이 가벼워저 성능, 빌드 최적화가 중요한 프로젝트에 좋고, enum은 디버깅이 더 중요한 작은 프로젝트에 좋다.