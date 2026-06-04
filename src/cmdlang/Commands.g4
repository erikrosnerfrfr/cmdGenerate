grammar Commands;

program: app statement* EOF; // todo: app am anfang, comments nicht skippen sondern mit ? in parserregeln und single line comments kommen nur vor <argumente>

WHITESPACE : [ \t\n\r]+ -> skip;
COMMENT : '/*' .*? '*/';
ONE_LINE_COMMENT  : '//' ~[\r\n]*;
INT: [1-9][0-9]*;
FLAG: '-''-'[a-zA-Z0-9_]+;
ARGUMENT: '<'IDENTIFIER'>';
STRING : '"' .*? '"' ;

// TYPE
//     : 'boolean'
//     | 'string'
//     ;


VALUE
    : 'true'
    | 'false'
    | INT
    | STRING
    ;

IDENTIFIER : [a-zA-Z0-9_]+;


/////////////////////////////////////////

statement
    : optionDef
    | def
    | commandDef;

def: COMMENT? IDENTIFIER IDENTIFIER';';

optionDef
    : COMMENT? 'option' IDENTIFIER':' IDENTIFIER('='VALUE)?';';

commandDef
    : COMMENT? IDENTIFIER IDENTIFIER (FLAG)* (ONE_LINE_COMMENT? ARGUMENT)*';';

app
    : COMMENT? 'app' IDENTIFIER';';