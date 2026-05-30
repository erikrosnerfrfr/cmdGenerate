grammar Commands;

program: statement* EOF;

WHITESPACE : [ \t\n\r_]+ -> skip;
COMMENT : '/*'.*?'*/' -> skip;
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

TYPE : [a-zA-Z_]+;

IDENTIFIER : [a-zA-Z0-9_]+;

/////////////////////////////////////////

statement
    : optionDef
    | def
    | commandDef;

def: TYPE IDENTIFIER';';

optionDef
    : 'option' IDENTIFIER':' TYPE('='VALUE)?';';

commandDef
    : TYPE IDENTIFIER (FLAG)* ARGUMENT';';