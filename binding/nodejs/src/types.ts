/*
  Copyright 2025-2026 Picovoice Inc.
  You may not use this file except in compliance with the license. A copy of the license is located in the "LICENSE"
  file accompanying this source.
  Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on
  an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the
  specific language governing permissions and limitations under the License.
*/

export type RhinoInitOptions = {
  modelPath?: string;
  device?: string;
  sensitivity?: number;
  endpointDurationSec?: number;
  requireEndpoint?: boolean;
};

export type RhinoInputOptions = {
  libraryPath?: string;
};

export type RhinoOptions = RhinoInitOptions & RhinoInputOptions;