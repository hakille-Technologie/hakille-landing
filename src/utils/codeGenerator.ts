import { ModelConfig, Framework } from '../pages/Model/types/model';

const generatePyTorchCode = (model: ModelConfig): string => {
  const imports = `import torch
import torch.nn as nn`;

  const layerDefinitions = model.layers.map(layer => {
    switch (layer.type) {
      case 'conv2d':
        return `self.${layer.name} = nn.Conv2d(
          in_channels=${layer.params.inChannels || 3},
          out_channels=${layer.params.filters},
          kernel_size=${layer.params.kernelSize},
          stride=${layer.params.stride}
        )`;
      case 'lstm':
        return `self.${layer.name} = nn.LSTM(
          input_size=${layer.params.inputSize || 64},
          hidden_size=${layer.params.units},
          batch_first=True
        )`;
      // Add more layer types...
      default:
        return '';
    }
  }).join('\n    ');

  return `${imports}

class ${model.name}(nn.Module):
    def __init__(self):
        super().__init__()
        ${layerDefinitions}
    
    def forward(self, x):
        # Add forward pass implementation
        pass`;
};

const generateTensorFlowCode = (model: ModelConfig): string => {
  const imports = `import tensorflow as tf
from tensorflow.keras import layers, Model`;

  const layerDefinitions = model.layers.map(layer => {
    switch (layer.type) {
      case 'conv2d':
        return `layers.Conv2D(
          filters=${layer.params.filters},
          kernel_size=${layer.params.kernelSize},
          strides=${layer.params.stride},
          activation='${layer.params.activation}'
        )`;
      case 'lstm':
        return `layers.LSTM(
          units=${layer.params.units},
          return_sequences=${layer.params.returnSequences}
        )`;
      // Add more layer types...
      default:
        return '';
    }
  }).join(',\n    ');

  return `${imports}

def create_${model.name.toLowerCase()}():
    inputs = layers.Input(shape=(None, None, 3))
    x = inputs
    
    # Model layers
    x = tf.keras.Sequential([
        ${layerDefinitions}
    ])(x)
    
    model = Model(inputs=inputs, outputs=x)
    return model

# Create and compile model
model = create_${model.name.toLowerCase()}()
model.compile(
    optimizer='${model.hyperparameters.optimizer}',
    loss='${model.hyperparameters.lossFunction}',
    metrics=['accuracy']
)`;
};

export const generateCode = (model: ModelConfig, framework: Framework): string => {
  return framework === 'pytorch' ? generatePyTorchCode(model) : generateTensorFlowCode(model);
};