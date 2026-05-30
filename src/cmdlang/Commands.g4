grammar Commands;

program: statement* EOF;

WHITESPACE : [ \t\n\r]+ -> skip;
COMMENT : '/*' .*? '*/' -> skip;
ONE_LINE_COMMENT  : '//' ~[\r\n]* -> skip ;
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

def: IDENTIFIER IDENTIFIER';';

optionDef
    : 'option' IDENTIFIER':' IDENTIFIER('='VALUE)?';';

commandDef
    : IDENTIFIER IDENTIFIER (FLAG)* ARGUMENT*';';