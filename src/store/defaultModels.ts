import {Model, ModelOrigin, ModelType} from '../utils/types';
import {chatTemplates} from '../utils/chat';
import {defaultCompletionParams} from '../utils/completionSettingsVersions';
import {Platform} from 'react-native';

export const MODEL_LIST_VERSION = 1;

const iosOnlyModels: Model[] = [];

const androidOnlyModels: Model[] = [];

const crossPlatformModels: Model[] = [
  {
    id: 'bartowski/Qwen_Qwen3.5-2B-GGUF/Qwen_Qwen3.5-2B-Q4_K_M.gguf',
    author: 'bartowski',
    repo: 'Qwen_Qwen3.5-2B-GGUF',
    name: 'Qwen3.5-2B (Q4_K_M)',
    type: 'Qwen',
    capabilities: ['instructions', 'vision', 'multilingual'],
    size: 1315634944,
    params: 2000000000,
    isDownloaded: false,
    downloadUrl:
      'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-GGUF/resolve/main/Qwen_Qwen3.5-2B-Q4_K_M.gguf',
    hfUrl: 'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-GGUF',
    progress: 0,
    filename: 'Qwen_Qwen3.5-2B-Q4_K_M.gguf',
    isLocal: false,
    origin: ModelOrigin.PRESET,
    defaultChatTemplate: {...chatTemplates.qwen25},
    chatTemplate: chatTemplates.qwen25,
    defaultCompletionSettings: {
      ...defaultCompletionParams,
      n_predict: 500,
      temperature: 0.7,
    },
    completionSettings: {
      ...defaultCompletionParams,
      n_predict: 500,
      temperature: 0.7,
    },
    defaultStopWords: ['<|im_end|>'],
    stopWords: ['<|im_end|>'],
    supportsThinking: true,
    visionEnabled: true,
    modelType: ModelType.VISION,
    supportsMultimodal: true,
    compatibleProjectionModels: [
      'bartowski/Qwen_Qwen3.5-2B-GGUF/mmproj-Qwen_Qwen3.5-2B-bf16.gguf',
    ],
    defaultProjectionModel:
      'bartowski/Qwen_Qwen3.5-2B-GGUF/mmproj-Qwen_Qwen3.5-2B-bf16.gguf',
    hfModelFile: {
      rfilename: 'Qwen_Qwen3.5-2B-Q4_K_M.gguf',
      url: 'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-GGUF/resolve/main/Qwen_Qwen3.5-2B-Q4_K_M.gguf',
      size: 1315634944,
      oid: '0643c567866244869a7572b2aad84e41390c2b30b7e8138a6ba3c57ae8ae98cb',
      lfs: {
        oid: '0643c567866244869a7572b2aad84e41390c2b30b7e8138a6ba3c57ae8ae98cb',
        size: 1315634944,
        pointerSize: 135,
      },
      canFitInStorage: true,
    },
  },
  {
    id: 'bartowski/Qwen_Qwen3.5-2B-GGUF/mmproj-Qwen_Qwen3.5-2B-bf16.gguf',
    author: 'bartowski',
    repo: 'Qwen_Qwen3.5-2B-GGUF',
    name: 'mmproj-Qwen3.5-2B-bf16',
    type: 'Qwen',
    capabilities: [],
    size: 671372448,
    params: 2000000000,
    isDownloaded: false,
    downloadUrl:
      'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-GGUF/resolve/main/mmproj-Qwen_Qwen3.5-2B-bf16.gguf',
    hfUrl: 'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-GGUF',
    progress: 0,
    filename: 'mmproj-Qwen_Qwen3.5-2B-bf16.gguf',
    isLocal: false,
    origin: ModelOrigin.PRESET,
    modelType: ModelType.PROJECTION,
    defaultChatTemplate: {...chatTemplates.qwen25},
    chatTemplate: chatTemplates.qwen25,
    defaultCompletionSettings: {
      ...defaultCompletionParams,
      n_predict: 500,
      temperature: 0.7,
    },
    completionSettings: {
      ...defaultCompletionParams,
      n_predict: 500,
      temperature: 0.7,
    },
    defaultStopWords: ['<|im_end|>'],
    stopWords: ['<|im_end|>'],
    hfModelFile: {
      rfilename: 'mmproj-Qwen_Qwen3.5-2B-bf16.gguf',
      url: 'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-GGUF/resolve/main/mmproj-Qwen_Qwen3.5-2B-bf16.gguf',
      size: 671372448,
      canFitInStorage: true,
    },
  },
];

export const defaultModels =
  Platform.OS === 'android'
    ? [...androidOnlyModels, ...crossPlatformModels]
    : [...iosOnlyModels, ...crossPlatformModels];

/**
 * QwenApp: 仅允许这些模型出现在列表/被加载，避免用户误选其它历史残留模型导致崩溃。
 */
export const ALLOWED_MODEL_IDS = new Set(defaultModels.map(m => m.id));
