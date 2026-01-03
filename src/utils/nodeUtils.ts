import { NodeType } from '@/types/Node';

export const defaultNodeParams: Record<NodeType, any> = {
  input: {
    label: 'Input',
    ports: {
      inputs: [],
      outputs: [
        {
          id: 'output',
          type: 'output',
          label: 'Value',
          dataType: 'any',
          description: 'The input value',
        },
      ],
    },
    params: {
      prompt: 'Enter value:',
    },
  },
  output: {
    label: 'Output',
    ports: {
      inputs: [
        {
          id: 'input',
          type: 'input',
          label: 'Value',
          dataType: 'any',
          required: true,
          description: 'The value to output',
        },
      ],
      outputs: [],
    },
  },
  print: {
    label: 'Print',
    ports: {
      inputs: [
        {
          id: 'value',
          type: 'input',
          label: 'Value',
          dataType: 'any',
          required: true,
          description: 'The value to print',
        },
      ],
      outputs: [
        {
          id: 'output',
          type: 'output',
          label: 'Next',
          dataType: 'none',
          description: 'Continue execution',
        },
      ],
    },
  },
  function: {
    label: 'Function',
    ports: {
      inputs: [
        {
          id: 'params',
          type: 'input',
          label: 'Parameters',
          dataType: 'any',
          multiple: true,
          description: 'Function parameters',
        },
      ],
      outputs: [
        {
          id: 'return',
          type: 'output',
          label: 'Return',
          dataType: 'any',
          description: 'Return value',
        },
      ],
    },
    params: {
      functionName: '',
      code: '',
    },
  },
  class: {
    label: 'Class',
    ports: {
      inputs: [
        {
          id: 'init',
          type: 'input',
          label: '__init__',
          dataType: 'any',
          multiple: true,
          description: 'Constructor parameters',
        },
      ],
      outputs: [
        {
          id: 'instance',
          type: 'output',
          label: 'Instance',
          dataType: 'class',
          description: 'Class instance',
        },
      ],
    },
    params: {
      className: '',
      code: '',
    },
  },
  if: {
    label: 'If/Else',
    ports: {
      inputs: [
        {
          id: 'condition',
          type: 'input',
          label: 'Condition',
          dataType: 'boolean',
          required: true,
          description: 'Boolean condition',
        },
      ],
      outputs: [
        {
          id: 'then',
          type: 'output',
          label: 'Then',
          dataType: 'none',
          description: 'Execute if true',
        },
        {
          id: 'else',
          type: 'output',
          label: 'Else',
          dataType: 'none',
          description: 'Execute if false',
        },
      ],
    },
    params: {
      condition: '',
    },
  },
  loop: {
    label: 'Loop',
    ports: {
      inputs: [
        {
          id: 'iterable',
          type: 'input',
          label: 'Iterable',
          dataType: 'any',
          required: true,
          description: 'Collection to iterate over',
        },
      ],
      outputs: [
        {
          id: 'body',
          type: 'output',
          label: 'Body',
          dataType: 'none',
          description: 'Loop body',
        },
        {
          id: 'item',
          type: 'output',
          label: 'Item',
          dataType: 'any',
          description: 'Current item',
        },
      ],
    },
    params: {
      variableName: 'item',
    },
  },
};
